# StaggeredPanel

Use `StaggeredPanel` for cards of different heights that should flow into the shortest available column. It is useful for a small gallery of tiles with uneven content.

## Appearance

| Light | Dark |
| --- | --- |
| ![StaggeredPanel in Light](../screenshots/controls/staggered-panel-light.png) | ![StaggeredPanel in Dark](../screenshots/controls/staggered-panel-dark.png) |

## Example

```xml
<fluence:StaggeredPanel DesiredColumnWidth="150" ColumnSpacing="10"
                        RowSpacing="10" MaxWidth="620">
    <fluence:Card Height="70"><TextBlock Text="Planning" /></fluence:Card>
    <fluence:Card Height="110"><TextBlock Text="Research" /></fluence:Card>
    <fluence:Card Height="85"><TextBlock Text="Design" /></fluence:Card>
</fluence:StaggeredPanel>
```

The panel computes how many columns fit the available width and places each visible child in the current shortest column, breaking ties toward the first. Collapsed children do not take a slot or create empty columns. `DesiredColumnWidth` controls the target column count; actual column widths share the available space. This panel lays out its children directly and does not virtualize large data sets.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/StaggeredPanel.md)
- [Control source](../../Fluence.Wpf/Controls/StaggeredPanel.cs)
