# SmoothScrollViewer

## Description

Put content inside `SmoothScrollViewer` to scroll it with the Fluent scrollbar styling.

| Light | Dark |
| --- | --- |
| ![Constrained SmoothScrollViewer before scrolling in light mode](../screenshots/controls/smooth-scroll-viewer-light.png) | ![Constrained SmoothScrollViewer before scrolling in dark mode](../screenshots/controls/smooth-scroll-viewer-dark.png) |

### After scrolling

The lower items come into view and the scrollbar indicator appears at the right edge.

| Light | Dark |
| --- | --- |
| ![SmoothScrollViewer after scrolling in light mode](../screenshots/controls/smooth-scroll-viewer-light-scrolled.png) | ![SmoothScrollViewer after scrolling in dark mode](../screenshots/controls/smooth-scroll-viewer-dark-scrolled.png) |

## Example usage

```xml
<fluence:SmoothScrollViewer Height="220">
    <StackPanel Height="500">
        <TextBlock Text="Top of the content" />
        <TextBlock Margin="0,450,0,0" Text="Bottom of the content" />
    </StackPanel>
</fluence:SmoothScrollViewer>
```


```csharp
var viewer = new Fluence.Wpf.Controls.SmoothScrollViewer { ScrollDuration = new System.Windows.Duration(System.TimeSpan.FromMilliseconds(250)) };
```


## Key properties

| Property | Default | Purpose |
| --- | --- | --- |
| `ScrollDuration` | 250 ms | Duration of a smooth scroll animation. |
| `Content` | `null` | Content presented in the scrolling viewport. |

## State and behavior

Give the viewer a limited height so there is a viewport to scroll within. The example sets `Height="220"` and puts a 500-DIP panel inside it.

## Parts

### ScrollBarExtensions {#scroll-bar-extensions}

#### Description {#scroll-bar-extensions-description}

The Gallery uses `ScrollBarExtensions` on the WPF scrollbar in the `SmoothScrollViewer` template. The first capture shows the indicator near the top of the scroll track.

##### After scrolling {#scroll-bar-extensions-after-scrolling}

The vertical scrollbar indicator moves lower as the end of the list comes into view.

#### Example usage {#scroll-bar-extensions-example-usage}

```xml
<fluence:SmoothScrollViewer Height="160">
    <StackPanel Height="500">
        <TextBlock Text="Top" />
        <TextBlock Margin="0,450,0,0" Text="Bottom" />
    </StackPanel>
</fluence:SmoothScrollViewer>
```

The Fluence scroll viewer template applies `ScrollBarExtensions.IsIndicatorEnabled` to its internal scroll bars. A custom scrollbar can set that attached property only when its template supports the Fluence indicator states. A standalone bar has no scroll viewer host and stays visible.

#### State and behavior {#scroll-bar-extensions-state-and-behavior}

The attached indicator settings control how the WPF scrollbar looks during interaction.

#### Reference {#scroll-bar-extensions-reference}

- [C# API reference](../api/Fluence.Wpf.Controls/ScrollBarExtensions.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/ScrollBarExtensions.cs)
- [Control catalog](../controls.md)

## Events

`ScrollChanged` reports scrolling and viewport changes.

## Related

- [C# how-to guide](../how-to/window-and-title-bar.md)

## Reference

- [C# API reference](../api/Fluence.Wpf.Controls/SmoothScrollViewer.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GalleryLayoutPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/SmoothScrollViewer.cs)
- [Control catalog](../controls.md)
