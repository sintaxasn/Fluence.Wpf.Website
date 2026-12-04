# VirtualizingUniformGrid

Use `VirtualizingUniformGrid` as an items panel for a large, ungrouped collection of equal-size cells. It realizes cells near the viewport while the user scrolls.

## Appearance

| Light | Dark |
| --- | --- |
| ![VirtualizingUniformGrid in Light](../screenshots/controls/virtualizing-uniform-grid-light.png) | ![VirtualizingUniformGrid in Dark](../screenshots/controls/virtualizing-uniform-grid-dark.png) |

## Example

```xml
<fluence:ListView ItemsSource="{Binding Records}" Height="240"
                  ScrollViewer.CanContentScroll="True"
                  VirtualizingPanel.IsVirtualizing="True">
    <fluence:ListView.ItemsPanel>
        <ItemsPanelTemplate>
            <fluence:VirtualizingUniformGrid ItemWidth="126" ItemHeight="38" />
        </ItemsPanelTemplate>
    </fluence:ListView.ItemsPanel>
</fluence:ListView>
```

Set both `ItemWidth` and `ItemHeight` and give the list a bounded viewport. The items control must use logical scrolling (`ScrollViewer.CanContentScroll="True"`) and an ungrouped source for the panel's virtualization path. Items with substantially different rendered sizes need a different panel, such as [StaggeredPanel](staggered-panel.md) for a small set.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/VirtualizingUniformGrid.md)
- [Control source](../../Fluence.Wpf/Controls/VirtualizingUniformGrid.cs)
