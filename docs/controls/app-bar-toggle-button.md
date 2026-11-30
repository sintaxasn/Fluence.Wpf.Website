# AppBarToggleButton

Use `AppBarToggleButton` for an action whose on/off state should remain visible in a compact command surface. It extends WPF toggle behavior with an icon and label.

## Appearance

| Light | Dark |
| --- | --- |
| ![AppBarToggleButton in Light](../screenshots/controls/app-bar-toggle-button-light.png) | ![AppBarToggleButton in Dark](../screenshots/controls/app-bar-toggle-button-dark.png) |

## Example

```xml
<fluence:AppBarToggleButton Label="Pin"
                            IsChecked="{Binding IsPinned, Mode=TwoWay}">
    <fluence:AppBarToggleButton.Icon>
        <fluence:FontIcon Glyph="&#xE718;" />
    </fluence:AppBarToggleButton.Icon>
</fluence:AppBarToggleButton>
```

Use a short `Label` that describes the action. `IsChecked` is the WPF toggle state; bind it to the same state your command uses. For a bar that manages primary and overflow commands as data, use [CommandBar](command-bar.md) with toggle `CommandBarItem` objects.

- [Control catalog](../controls.md#upstream-components)
- [C# API reference](../api/Fluence.Wpf.Controls/AppBarToggleButton.md)
- [Control source](../../Fluence.Wpf/Controls/AppBarToggleButton.cs)
