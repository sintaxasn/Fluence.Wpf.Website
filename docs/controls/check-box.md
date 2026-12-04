# CheckBox

## Description

Use check boxes for options that can be selected independently. Turn on `IsThreeState` for a parent check box that needs to show a mixed selection, such as **Select all** when only some items are checked.

| Light | Dark |
| --- | --- |
| ![CheckBox in light mode](../screenshots/controls/check-box-light.png) | ![CheckBox in dark mode](../screenshots/controls/check-box-dark.png) |

## Example usage

```xml
<fluence:CheckBox Content="Two-state checkbox" IsChecked="True" />
```

```csharp
var option = new Fluence.Wpf.Controls.CheckBox { Content = "Enable", IsChecked = true };
```

## Key properties

| Property | Default | Purpose |
| --- | --- | --- |
| `IsChecked` | `false` (WPF default) | Check state; can be indeterminate when three-state behavior is enabled. |
| `IsThreeState` | `false` (WPF default) | Allows an indeterminate state. |
| `Description` | `null` | Supporting text for the option. |
| `CornerRadius` | `4` | Rounds the indicator. |

## State and behavior

`IsChecked` is `true` for checked and `false` for unchecked. With `IsThreeState` enabled, it can also be `null` for indeterminate.

In High Contrast, the indeterminate plate and dash use their own normal, hover, pressed, and disabled resources, distinct from the checked mark. The [theme resource guide](../theming.md#high-contrast-roles) lists the published keys and their Windows color roles.

## Additional behavior

The `CheckBox` keeps native WPF selection, input, and automation behavior. The box is 20 DIPs across with a 1-DIP outline. The check draws along its 1.225-DIP stroke in 316.7 ms in normal and hover states, or in 150 ms when pressed from unchecked. Unchecking erases it in 66.7 ms. Only the visible length of the path changes. The indeterminate dash stays still.

The control combines changes received before layout and plays pending transitions in a bounded queue, in arrival order. On load, after a template change, or when motion is disabled, the control displays the current glyph immediately. Unloading cancels the animation and clears the queue. The check geometry and route data are adapted from Microsoft WinUI's [`AnimatedAcceptVisualSource`](https://github.com/microsoft/microsoft-ui-xaml/blob/7b12709347527238494ca28cb9fed326d513e779/controls/dev/AnimatedIcon/AnimatedVisuals/AnimatedAcceptVisualSource.cpp) and [`CheckBox` theme resources](https://github.com/microsoft/microsoft-ui-xaml/blob/7b12709347527238494ca28cb9fed326d513e779/controls/dev/CommonStyles/CheckBox_themeresources.xaml), under the upstream repository's [MIT license](https://github.com/microsoft/microsoft-ui-xaml/blob/7b12709347527238494ca28cb9fed326d513e779/LICENSE).

### Theme resource roles

CheckBox publishes separate `CheckBoxCheckBackgroundFillIndeterminate*` plate and `CheckBoxCheckGlyphForegroundIndeterminate*` dash families. Each has base, `PointerOver`, `Pressed`, and `Disabled` color keys with brush twins. In High Contrast, the plate uses Highlight, HighlightText, Highlight, and GrayText in that order; the dash uses HighlightText, Highlight, HighlightText, and Window. In Light and Dark, these roles use the same accent and on-accent values as the corresponding checked states. Custom templates should use the indeterminate keys when the high-contrast distinction matters.

`CheckBoxCheckBackgroundStrokeIndeterminatePointerOver` and its `Brush` twin give the indeterminate hover outline its own semantic role. Light and Dark resolve it to `AccentFillSecondary`; High Contrast resolves it to `Highlight`, while the indeterminate fill remains `HighlightText`.

## Events

The inherited `Checked`, `Unchecked`, and `Indeterminate` events report check-state changes.

## Related

- [C# how-to guide](../how-to/inputs-and-data.md)

## Reference

- [C# API reference](../api/Fluence.Wpf.Controls/CheckBox.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GallerySelectionPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GallerySelectionPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/CheckBox.cs)
- [Control catalog](../controls.md)
