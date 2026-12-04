# SettingsExpander

Use `SettingsExpander` to keep a group of related settings under one expandable heading. Supply the rows through `ItemsSource` and `ItemTemplate`.

## Appearance

| Light | Dark |
| --- | --- |
| ![SettingsExpander in Light](../screenshots/controls/settings-expander-light.png) | ![SettingsExpander in Dark](../screenshots/controls/settings-expander-dark.png) |

## Example

```xml
<fluence:SettingsExpander Header="Privacy" Description="Optional data sharing"
                           ItemsSource="{Binding PrivacyOptions}">
    <fluence:SettingsExpander.ItemTemplate>
        <DataTemplate>
            <fluence:SettingsCard Header="{Binding Name}">
                <fluence:ToggleSwitch IsChecked="{Binding Enabled, Mode=TwoWay}"
                                      AutomationProperties.Name="{Binding Name}" />
            </fluence:SettingsCard>
        </DataTemplate>
    </fluence:SettingsExpander.ItemTemplate>
</fluence:SettingsExpander>
```

Each item in `PrivacyOptions` needs `Name` and `Enabled` properties. The expander uses the native WPF expansion behavior; the setting controls inside remain independent. For one setting without a collapsible group, use [SettingsCard](settings-card.md).

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryUpstreamPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/SettingsExpander.md)
- [Control source](../../Fluence.Wpf/Controls/SettingsExpander.cs)
