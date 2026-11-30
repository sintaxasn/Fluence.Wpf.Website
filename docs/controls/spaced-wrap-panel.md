# SpacedWrapPanel

Use `SpacedWrapPanel` for chips or cards that wrap into new rows with consistent gaps. Its spacing and padding are built into the panel.

## Appearance

| Light | Dark |
| --- | --- |
| ![SpacedWrapPanel in Light](../screenshots/controls/spaced-wrap-panel-light.png) | ![SpacedWrapPanel in Dark](../screenshots/controls/spaced-wrap-panel-dark.png) |

## Example

```xml
<fluence:SpacedWrapPanel MaxWidth="420" HorizontalSpacing="10"
                         VerticalSpacing="10" Padding="4" StretchMode="Last">
    <fluence:Card MinWidth="110"><TextBlock Text="North" /></fluence:Card>
    <fluence:Card MinWidth="105"><TextBlock Text="East" /></fluence:Card>
    <fluence:Card MinWidth="115"><TextBlock Text="Central" /></fluence:Card>
</fluence:SpacedWrapPanel>
```

`StretchMode="Last"` lets the last child in each line fill the space left on that line. Use `Orientation` to choose the wrapping direction. A finite width or height is needed for predictable line breaks; an unbounded axis cannot tell the panel where to wrap.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/SpacedWrapPanel.md)
- [Control source](../../Fluence.Wpf/Controls/SpacedWrapPanel.cs)
