# PropertySizer

Use `PropertySizer` to let a person resize a numeric layout property without changing the surrounding Grid definitions. Bind the target dimension to its `Value`.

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

Dragging or using arrow keys changes `Value` within `Minimum` and `Maximum`; the bound card width follows. `Orientation` chooses the movement axis, and `IsDirectionReversed` changes which direction increases the value. Use native WPF `GridSplitter` when the user should resize Grid rows or columns directly.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/PropertySizer.md)
- [Control source](../../Fluence.Wpf/Controls/PropertySizer.cs)
