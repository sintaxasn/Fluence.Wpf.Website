# FlipView

Use `FlipView` to show one item from a small sequence at a time. It provides previous and next controls and exposes the current page as a selection to UI Automation.

## Appearance

| Light | Dark |
| --- | --- |
| ![FlipView in Light](../screenshots/controls/flip-view-light.png) | ![FlipView in Dark](../screenshots/controls/flip-view-dark.png) |

## Example

```xml
<fluence:FlipView x:Name="ReportPages" Width="320" Height="120" SelectedIndex="0">
    <TextBlock Text="Overview" />
    <TextBlock Text="Details" />
    <TextBlock Text="Summary" />
</fluence:FlipView>
```

Bind `ItemsSource` and `SelectedIndex` for data-driven pages. `CanGoPrevious` and `CanGoNext` report whether another item is available. Set `IsTransitionEnabled="False"` when an immediate swap fits your task. Pair the view with [PipsPager](pips-pager.md) when a compact page-position indicator helps.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryDataPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/FlipView.md)
- [Control source](../../Fluence.Wpf/Controls/FlipView.cs)
