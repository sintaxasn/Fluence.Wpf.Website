# Requirements and compatibility

Fluence.Wpf supports the following WPF targets on Windows.

| Target | Intended use |
| --- | --- |
| `net472` | .NET Framework 4.7.2 WPF applications |
| `net10.0-windows10.0.26100.0` | .NET 10 WPF applications on Windows |

## Windows and backdrop support

Windows 10 version 1809 is the minimum. The core controls, themes, and High Contrast resources run there. Mica, Tabbed, DWM Acrylic, and DWM rounded corners depend on Windows 11 support. On Windows 10, Fluence uses legacy acrylic when available and allowed, or falls back to an opaque surface. High Contrast always uses an opaque surface.

Set `WindowBackdropType` to request a material. The Windows version, theme, and transparency settings decide what you see. The library runs in WPF, and your app needs the runtime for its target framework. Neither the Windows App SDK nor the WinUI runtime is required.

For a blur over an explicit WPF visual inside the same window, use [in-app acrylic](../controls/acrylic-element.md). It uses a solid fallback in High Contrast, when transparency effects are disabled, or when hardware or the source cannot support the material.

The gallery targets `net472` and .NET 10, and the MVVM sample targets .NET 10. See [known issues](../../KNOWN_ISSUES.md) for accepted platform gaps. The PowerShell module has a distinct runtime matrix documented in [its requirements](../powershell/requirements.md). Continue with [installation](installation.md).
