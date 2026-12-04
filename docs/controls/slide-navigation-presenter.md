# SlideNavigationPresenter

## Description

Set `TransitionEffect` on `SlideNavigationPresenter` to choose which side incoming content slides in from.

| Light | Dark |
| --- | --- |
| ![SlideNavigationPresenter in light mode](../screenshots/controls/slide-navigation-presenter-light.png) | ![SlideNavigationPresenter in dark mode](../screenshots/controls/slide-navigation-presenter-dark.png) |

## Example usage

```xml
<fluence:SlideNavigationPresenter
    x:Name="SectionHost"
    TransitionEffect="FromRight">
    <TextBlock Text="Current page" />
</fluence:SlideNavigationPresenter>
```

With a page already displayed, set the effect before replacing `Content`. For backward navigation, use `FromLeft`:

```csharp
SectionHost.TransitionEffect = Fluence.Wpf.SlideNavigationTransitionEffect.FromLeft;
SectionHost.Content = new System.Windows.Controls.TextBlock { Text = "Previous view" };
```


## Key properties

| Property | Default | Purpose |
| --- | --- | --- |
| `TransitionEffect` | `FromRight` | Choose `FromRight` or `FromLeft` before changing content. |
| `Content` | `null` | The currently displayed content. |

## State and behavior

Incoming content slides in from the right by default. Set `TransitionEffect` to `FromLeft` before changing the content when the user goes back.

## Related

- [C# how-to guide](../how-to/navigation-and-tabs.md)

## Reference

- [C# API reference](../api/Fluence.Wpf.Controls/SlideNavigationPresenter.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GalleryNavigationPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GalleryNavigationPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/SlideNavigationPresenter.cs)
- [Control catalog](../controls.md)
