# PropertySizer

Bind a dimension such as a preview card's width to `PropertySizer.Value`. The user can resize the card while the surrounding `Grid` definitions stay the same.

## Appearance

| Light | Dark |
| --- | --- |
| ![PropertySizer in Light](../screenshots/controls/property-sizer-light.png) | ![PropertySizer in Dark](../screenshots/controls/property-sizer-dark.png) |

## Example

```xml
<Grid>
    <Grid.ColumnDefinitions>
        <ColumnDefinition Width="Auto" />
        <ColumnDefinition Width="12" />
    </Grid.ColumnDefinitions>
    <fluence:Card Width="{Binding Value, ElementName=PreviewSizer}">
        <TextBlock Text="Resizable preview" />
    </fluence:Card>
    <fluence:PropertySizer x:Name="PreviewSizer" Grid.Column="1"
                            Orientation="Horizontal" Minimum="110" Maximum="280"
                            Value="170" AutomationProperties.Name="Preview width" />
</Grid>
```

Drag the sizer or use the arrow keys to change `Value` between `Minimum` and `Maximum`. The bound card follows. `Orientation` chooses the movement axis, and `IsDirectionReversed` changes which direction increases the value. Use native WPF `GridSplitter` when the user should resize Grid rows or columns directly.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/PropertySizer.md)
- [Control source](../../Fluence.Wpf/Controls/PropertySizer.cs)
