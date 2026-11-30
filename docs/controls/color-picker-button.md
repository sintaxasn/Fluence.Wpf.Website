# ColorPickerButton

Use `ColorPickerButton` to show a compact color swatch that opens a picker when activated.

## Appearance

| Light | Dark |
| --- | --- |
| ![ColorPickerButton in Light](../screenshots/controls/color-picker-button-light.png) | ![ColorPickerButton in Dark](../screenshots/controls/color-picker-button-dark.png) |

## Example

```xml
<fluence:ColorPickerButton Color="{Binding AccentColor, Mode=TwoWay}"
                           IsAlphaEnabled="False"
                           AutomationProperties.Name="Accent color" />
```

`Color` is the selected WPF color. Set `IsAlphaEnabled` when transparency is a meaningful choice. Provide an accessible name that identifies what the color changes; the swatch alone does not supply that context. For an always visible spectrum and channel controls, use [ColorPicker](color-picker.md).

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryFormsPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/ColorPickerButton.md)
- [Control source](../../Fluence.Wpf/Controls/ColorPickerButton.cs)
