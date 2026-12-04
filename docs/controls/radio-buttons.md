# RadioButtons

Use `RadioButtons` for one choice from a short set of visible options. The control presents data items as radio options and can also host authored `RadioButton` controls.

## Appearance

| Light | Dark |
| --- | --- |
| ![RadioButtons in Light](../screenshots/controls/radio-buttons-light.png) | ![RadioButtons in Dark](../screenshots/controls/radio-buttons-dark.png) |

## Example

```xml
<fluence:RadioButtons Header="Configuration" SelectedIndex="0">
    <fluence:RadioButton Content="Standard" Description="Use the defaults" />
    <fluence:RadioButton Content="Custom" Description="Choose each setting" />
</fluence:RadioButtons>
```

Bind `SelectedItem` or `SelectedValue` to the application state for a data-driven group. `Orientation` changes the layout direction. Keep the `Header` meaningful and describe consequences in the option text or description. Each option remains a separate radio choice in UI Automation, including when multiple groups happen to use the same native `GroupName`.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GallerySelectionPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/RadioButtons.md)
- [Control source](../../Fluence.Wpf/Controls/RadioButtons.cs)
