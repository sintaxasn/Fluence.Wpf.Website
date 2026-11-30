# RangeSelector

Use `RangeSelector` when a person chooses an interval rather than one value. Its two thumbs edit `LowerValue` and `UpperValue` independently within `Minimum` and `Maximum`.

## Appearance

| Light | Dark |
| --- | --- |
| ![RangeSelector in Light](../screenshots/controls/range-selector-light.png) | ![RangeSelector in Dark](../screenshots/controls/range-selector-dark.png) |

## Example

```xml
<fluence:RangeSelector Minimum="0" Maximum="100"
                       LowerValue="{Binding MinimumPrice, Mode=TwoWay}"
                       UpperValue="{Binding MaximumPrice, Mode=TwoWay}"
                       StepFrequency="5"
                       AutomationProperties.Name="Price range" />
```

The control clamps the lower endpoint to the upper endpoint and vice versa. Pointer and keyboard changes follow `StepFrequency`; assigning a bound value does not round it to a step. Arrow keys move the focused thumb by one step, and Page Up or Page Down move it by ten. Each endpoint has its own range value in UI Automation. Set `Orientation="Vertical"` for a vertical range.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryInputsPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/RangeSelector.md)
- [Control source](../../Fluence.Wpf/Controls/RangeSelector.cs)
