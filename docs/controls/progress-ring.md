# ProgressRing

## Description

ProgressRing is a WPF `Control` that displays indeterminate or measurable progress.

| Light | Dark |
| --- | --- |
| ![ProgressRing in light mode](../screenshots/controls/progress-ring-light.png) | ![ProgressRing in dark mode](../screenshots/controls/progress-ring-dark.png) |

## Example usage

```xml
<fluence:ProgressRing IsActive="True" />
```

```csharp
var ring = new Fluence.Wpf.Controls.ProgressRing { IsActive = true };
```

## Key properties

| Property | Default | Purpose |
| --- | --- | --- |
| `IsActive` | `true` | Activates the ring. |
| `IsIndeterminate` | `true` | Shows ongoing work without a value. |
| `Value` | `0` | Current determinate value. |
| `Minimum`, `Maximum` | `0`, `100` | Bounds of the progress range. |
| `ShowError`, `ShowPaused` | `false` | Select error or paused presentation. |

## State and behavior

Set `IsActive` to start or stop the ring. Set `Value` to report measurable progress.

## Related

- [C# how-to guide](../how-to/dialogs-and-feedback.md)

## Additional behavior

An active indeterminate ring keeps its progress animation when Windows animations are disabled or when software rendering is in use. Inactive, hidden, unloaded, and determinate rings stop that animation, as does a paused ring without an error. Error state takes precedence over pause.

## Reference

- [C# API reference](../api/Fluence.Wpf.Controls/ProgressRing.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GalleryStatusPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GalleryStatusPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/ProgressRing.cs)
- [Control catalog](../controls.md)
