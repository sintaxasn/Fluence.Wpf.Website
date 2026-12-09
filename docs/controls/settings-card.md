# SettingsCard

Give a setting its own heading and description with `SettingsCard`. Add an input control if the user needs to change a value. The heading and the input can respond to separate actions.

## Appearance

| Light | Dark |
| --- | --- |
| ![SettingsCard in Light](../screenshots/controls/settings-card-light.png) | ![SettingsCard in Dark](../screenshots/controls/settings-card-dark.png) |

## Example

```xml
<fluence:SettingsCard Header="Background updates"
                      Description="Keep applications current"
                      Command="{Binding ShowUpdateDetails}">
    <fluence:ToggleSwitch IsChecked="{Binding BackgroundUpdates, Mode=TwoWay}"
                          AutomationProperties.Name="Background updates" />
</fluence:SettingsCard>
```

Bind `Command` to the action you want the header to run. Bind the toggle's state separately. Use `CommandParameter` when the action needs a setting identifier. The embedded control remains independently focusable and clickable. Give it an accessible name that describes the value it changes.

For several related settings that can expand together, use [SettingsExpander](settings-expander.md).

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryUpstreamPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/SettingsCard.md)
- [Control source](../../Fluence.Wpf/Controls/SettingsCard.cs)
