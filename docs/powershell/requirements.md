# PowerShell requirements

The module runs on Windows 10 version 1809 or later. It needs an interactive Windows desktop to show WPF windows.

| Host | Minimum version | Library build in the module |
| --- | --- | --- |
| Windows PowerShell (`powershell.exe`) | 5.1 | `net472` |
| PowerShell (`pwsh`) | 7.6 | `net10.0-windows10.0.26100.0` |

The manifest allows installation on PowerShell 7.0 through 7.5, but `Import-Module` checks the runtime and requires PowerShell 7.6 or later on the Core edition.

The release package includes both library builds, so you can use it without an SDK. For a source build, install the .NET SDKs and other prerequisites in the [module setup guide](../../Fluence.Wpf.PowerShell.Module/README.md).

The Windows 10 baseline supports the library's controls and dialogs. Mica and Tabbed backdrops require supported Windows 11 builds; the actual backdrop may fall back according to Windows capabilities and transparency settings. See [Windows and backdrop support](../csharp/requirements.md#windows-and-backdrop-support) and [appearance walkthrough](how-to/theming-at-runtime.md).
