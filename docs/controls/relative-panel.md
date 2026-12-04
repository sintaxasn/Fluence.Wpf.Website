# RelativePanel

Use `RelativePanel` when a small set of siblings should align to each other or to the panel edges. Relationships are attached properties on each child.

## Appearance

| Light | Dark |
| --- | --- |
| ![RelativePanel in Light](../screenshots/controls/relative-panel-light.png) | ![RelativePanel in Dark](../screenshots/controls/relative-panel-dark.png) |

## Example

```xml
<fluence:RelativePanel Height="160">
    <fluence:Card x:Name="ProjectCard"
                  fluence:RelativePanel.AlignLeftWithPanel="True"
                  fluence:RelativePanel.AlignTopWithPanel="True">
        <TextBlock Text="Quarterly review" />
    </fluence:Card>
    <fluence:Card Margin="12,0,0,0"
                  fluence:RelativePanel.RightOf="{Binding ElementName=ProjectCard}"
                  fluence:RelativePanel.AlignTopWith="{Binding ElementName=ProjectCard}">
        <TextBlock Text="Owner: Morgan Chen" />
    </fluence:Card>
</fluence:RelativePanel>
```

Use `ElementName` bindings for sibling references. Panel-edge flags such as `AlignRightWithPanel` need no reference. The panel measures opposing anchors and wrapped text, but relationships must have enough room to avoid overlap. For simple rows or columns, prefer StackPanel or Grid.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/RelativePanel.md)
- [Control source](../../Fluence.Wpf/Controls/RelativePanel.cs)
