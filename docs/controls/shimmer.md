# Shimmer

Use `Shimmer` as a loading placeholder shaped like the content it will reveal. Wrap each meaningful piece of content separately so the loading layout resembles the finished view.

## Appearance

| Light | Dark |
| --- | --- |
| ![Shimmer in Light](../screenshots/controls/shimmer-light.png) | ![Shimmer in Dark](../screenshots/controls/shimmer-dark.png) |

## Example

```xml
<fluence:Shimmer Width="220" Height="24" CornerRadius="6"
                 IsActive="{Binding IsLoading}">
    <TextBlock Text="{Binding DisplayName}" />
</fluence:Shimmer>
```

Set `IsLoading` when a request starts. The placeholder fades in where the content sits, and a soft highlight sweeps across it with a brief pause between passes. Assign the returned data before clearing `IsLoading` so the first text the reader sees is the new value. The placeholder fades away as the content appears in place. If another request starts during the reveal, the fade reverses smoothly.

Use `ShimmerWidth` and `ShimmerOpacity` to tune the highlight. `ShimmerDuration` controls one repeating cycle. Reduced motion and High Contrast show a stationary placeholder and switch immediately when the data arrives. If the request fails, clear the loading state and show an error or retry action.

For a custom template, use the theme resource `ShimmerHighlightColor` for the center of the gradient. It keeps the highlight visible against both Light and Dark backgrounds.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryStatusPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/Shimmer.md)
- [Control source](../../Fluence.Wpf/Controls/Shimmer.cs)
