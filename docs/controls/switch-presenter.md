# SwitchPresenter

Use `SwitchPresenter` to show content for the current value without replacing a whole page. Add `SwitchCase` entries and bind `Value` to the choice.

## Appearance

| Light | Dark |
| --- | --- |
| ![SwitchPresenter in Light](../screenshots/controls/switch-presenter-light.png) | ![SwitchPresenter in Dark](../screenshots/controls/switch-presenter-dark.png) |

## Example

```xml
<fluence:SwitchPresenter Value="{Binding CurrentView}">
    <fluence:SwitchCase Value="Summary" Content="3 reports ready to review" />
    <fluence:SwitchCase Value="Details" Content="2 approved reports and 1 draft" />
</fluence:SwitchPresenter>
```

The first case whose `Value` matches is displayed. Use the presenter's default content for values that have no case. A shared visual can have only one WPF parent; the presenter preserves ownership as cases change. For value conversion inside a binding rather than a visual swap, use `SwitchConverter`.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/SwitchPresenter.md)
- [Control source](../../Fluence.Wpf/Controls/SwitchPresenter.cs)
