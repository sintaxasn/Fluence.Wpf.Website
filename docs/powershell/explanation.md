# PowerShell architecture

The module runs in your PowerShell process. That matters when the host already has a WPF application, or when an event handler needs variables from your script. For a runnable example, start with the [walkthroughs](README.md#walkthroughs).

## One module, two library builds

At import, the module uses `$PSEdition` to pick one of its two library builds. Windows PowerShell 5.1 loads the .NET Framework build from `lib/net472`. PowerShell 7.6 and later load the .NET 10 build from `lib/net10.0-windows10.0.26100.0`.

The loader loads the chosen folder's sibling assemblies first and then `Fluence.Wpf.dll`. It deliberately does not hook `AppDomain.AssemblyResolve`: a PowerShell scriptblock used as a resolve handler can be invoked on a thread with no PowerShell context, and the runtime's attempt to build an error record for it re-enters the resolver and overflows the stack. Eager loading has no such failure mode.

If the process already holds a `Fluence.Wpf` assembly, the loader reuses it. The CLR will not load a second copy of the same identity into the same context, so the build loaded by the host first remains in use. The module compares versions and warns when that copy is older than the one it ships, because a cmdlet may then reach for a member that does not exist. Type names the library renamed between generations are looked up at call time rather than written as casts, so the same module code runs against both.

## Where the UI thread comes from

WPF needs a single-threaded apartment (STA) and one `Application` per process. The module checks the owning dispatcher on each call and chooses an inline STA thread or its own persistent STA runspace.

**Inline.** The calling thread is STA, which is the default for Windows PowerShell started from a console and for `pwsh`. The module creates the application on that thread the first time it needs one and shows dialogs there. The script waits for a modal dialog to close. A progress window shares the same thread and lets the script continue. Call `Update-FluenceProgress` during long work so WPF can process pending updates and repaint the window.

**Runspace.** The calling thread is MTA (`pwsh -MTA`, some hosting scenarios). WPF cannot run there, so the module opens one STA runspace, imports itself into it and shows every window on that thread. The runspace is published in `AppDomain` data so a later `Import-Module -Force` in the same process adopts it rather than starting a second UI thread, which WPF would refuse. The `-Initialize`, `-Content`, and handler blocks run in that UI runspace. Pass values through `-Data` because those blocks cannot see the caller’s functions or variables. On unload the module closes its progress window and retains an Application-owning runspace for reuse until the process exits.

For the primary `ConsoleHost` session, the module registers `PowerShell.Exiting` to close progress and shut down its owned secondary dispatcher before PowerShell disposes that runspace. Reimporting or removing the module does not end the application. A child runspace, a pushed session, or a custom host does not receive this terminal cleanup hook, because closing one of those sessions need not mean the process is ending. The engine event also does not cover forced process termination or closing the terminal window.

An inline STA dispatcher belongs to the caller. For terminal cleanup and host responsibilities, see [Use Fluence from an existing PowerShell host](how-to/use-in-existing-host.md#clean-up-an-application-you-own).

**Existing application.** A host application can be reused when the calling PowerShell runspace executes on its dispatcher thread. An application on another foreign thread is rejected with an actionable error. Passing a PowerShell delegate to that dispatcher would not establish a PowerShell execution context, so the module does not attempt it.

## Theme seeding and the three slots

The library publishes theme resources in application dictionaries. See [Theme resources](../theming.md) for the dictionary slots.

The module creates the WPF application and asks the library to apply a theme before opening the first window. The library handles the dictionary merges. The first Fluence call sets `Auto`, `Mica`, and the system accent, and records that setup in an AppDomain data slot shared with the MTA host’s UI runspace.

When you pass `-Theme`, `-Backdrop`, or `-Accent` to a dialog, later dialogs inherit those settings. Leave an option out to keep the current value, including values set by `Set-FluenceTheme` or `Set-FluenceAccent`. Dynamic resources let `Set-FluenceTheme` update windows that are already open.

## Why specifications are plain objects

`New-FluencePrompt` and `New-FluenceButton` return `PSCustomObject`s tagged with a `PSTypeName`. On an MTA host, the module can pass those objects by reference to the local UI runspace without loading a custom .NET class in both places.

The result is also a `PSCustomObject`. Your prompt and button names determine which properties it has, so you can read values like `$result.Server` and flags like `$result.Install` directly. You can also build a specification from a hashtable or JSON if it matches the shape in the [reference](reference/result-objects.md).

## Why the module runs in-process

Running dialogs in the caller’s process lets the module share an application and theme when the host calls from its WPF dispatcher. A prompt can carry a live `-ValidateScript` block that runs against the entered value. If the dialog fails, the caller can catch the exception in the same script.

The trade-off is that calls have to follow the dispatcher rules above, and the host can already have a copy of the library loaded. In that case the module uses the host’s copy.

<span id="why-the-module-is-not-in-the-solution"></span>

The module build and test gate are described in [Contributing](contributing.md).

## Related

- [Basic Usage](usage.md) to try the module
- [Walkthroughs](README.md#walkthroughs) for tasks
- [Reference](reference/README.md) for facts
- [theming.md](../theming.md) for the library's theme engine in depth
