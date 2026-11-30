# SettingsCard

Use `SettingsCard` for one setting with a heading, description, and an optional control. The heading can run a command while the control inside the card keeps its own interaction.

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

Bind `Command` to the header action, not to the toggle's state change. Use `CommandParameter` when the action needs a setting identifier. The embedded control remains independently focusable and clickable. Give it an accessible name that describes the value it changes.

For several related settings that can expand together, use [SettingsExpander](settings-expander.md).

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryUpstreamPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/SettingsCard.md)
- [Control source](../../Fluence.Wpf/Controls/SettingsCard.cs)
