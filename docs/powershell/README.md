# PowerShell introduction

Ask someone to confirm an install, fill in a form, or check progress while the script runs. `Fluence.Wpf.PowerShell` also lets you open your own WPF window from Windows PowerShell 5.1 or PowerShell 7.6 and later.

## The shortest path to a useful prompt

1. Check [requirements](requirements.md) for supported Windows and PowerShell versions.
2. [Install the module](installation.md).
3. Follow [basic usage](usage.md) to import the module, show a message, and read a result.
4. Once the first prompt works, try the walkthrough closest to what your script needs.

Use [controls and dialogs](controls.md) to compare the available interfaces. Use the [functions reference](reference/README.md) for exact parameters, validation, return values, and lifecycle behavior.

Fluence keeps WPF work on its UI thread and returns a typed result object or a value. Use that result in your script to decide whether to continue, retry, or roll back. Read the [module architecture](explanation.md) before sharing UI state across runspaces or calling Fluence from a host that already has a WPF application.

## Walkthroughs

- [Show dialogs and messages](how-to/dialogs.md)
- [Build forms and validate answers](how-to/forms-and-validation.md)
- [Show progress during long work](how-to/progress.md)
- [Host a custom window from XAML](how-to/windows-from-xaml.md)
- [Change theme, accent, and backdrop](how-to/theming-at-runtime.md)
- [Use the module in an existing WPF host](how-to/use-in-existing-host.md)

The [runnable examples](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf.PowerShell.Module/examples/README.md) provide complete scripts. [Architecture](explanation.md) explains the module's assembly and UI threading model, and [Contributing](contributing.md) covers source changes.

The [Controls Tour](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf.PowerShell.Module/examples/06-ControlsTour.ps1) opens on Inputs. Use the buttons on the left to switch to any of the other twelve categories. Try sorting the PowerShell-backed grid in Data or cropping an image in Editing. Workflows shows workspace controls, Panels shows responsive layouts, and Acrylic lets you move the source visual or switch to a solid fill.

To run the tour from a source checkout, follow the [module staging steps](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf.PowerShell.Module/README.md#use-the-module-from-a-source-checkout), then use the commands in the [examples catalogue](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf.PowerShell.Module/examples/README.md). The screenshots below show Inputs in Light and Dark. The tour guide has [screenshots of all thirteen categories](controls.md#tour-appearance-by-category).

![ControlsTour window in light mode](../screenshots/powershell-light.png)

![ControlsTour window in dark mode](../screenshots/powershell-dark.png)
