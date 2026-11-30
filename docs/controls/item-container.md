# ItemContainer

Use `ItemContainer` around one item that needs a selectable outer surface. Embedded buttons and toggles can still handle their own input.

## Appearance

| Light | Dark |
| --- | --- |
| ![ItemContainer in Light](../screenshots/controls/item-container-light.png) | ![ItemContainer in Dark](../screenshots/controls/item-container-dark.png) |

## Example

```xml
<fluence:ItemContainer IsSelected="{Binding IsCurrent, Mode=TwoWay}">
    <StackPanel Orientation="Horizontal">
        <TextBlock Text="Quarterly report" />
        <fluence:ToggleButton Content="Flag for review"
                              IsChecked="{Binding IsFlagged, Mode=TwoWay}" />
    </StackPanel>
</fluence:ItemContainer>
```

`IsSelected` is independent of the embedded toggle. Handle `Invoked` for an action on the item surface, such as opening its details. The control reports its pressed and selected states visually and through automation. Give the inner control a clear label for its own action.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryDataPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/ItemContainer.md)
- [Control source](../../Fluence.Wpf/Controls/ItemContainer.cs)
