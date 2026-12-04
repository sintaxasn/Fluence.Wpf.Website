# Button

## Description

Set `Appearance="Accent"` on the button for the primary action. Choose `Subtle` for commands that need less emphasis.

| Light | Dark |
| --- | --- |
| ![Button in light mode](../screenshots/controls/button-light.png) | ![Button in dark mode](../screenshots/controls/button-dark.png) |

### Disabled state {#captured-state-changes}

![Button disabled in light mode](../screenshots/controls/button-light-disabled.png)
![Button disabled in dark mode](../screenshots/controls/button-dark-disabled.png)

### Blue accent

![Button blue accent in light mode](../screenshots/controls/button-light-accent-blue.png)
![Button blue accent in dark mode](../screenshots/controls/button-dark-accent-blue.png)

### Orange accent

![Button orange accent in light mode](../screenshots/controls/button-light-accent-orange.png)
![Button orange accent in dark mode](../screenshots/controls/button-dark-accent-orange.png)

## Example usage

```xml
<fluence:Button Content="Accent style button" Appearance="Accent" />
```

```csharp
var button = new Fluence.Wpf.Controls.Button
{
    Content = "Save",
    Appearance = Fluence.Wpf.ControlAppearance.Accent,
};
```

## Key properties

| Property | Default | Purpose |
| --- | --- | --- |
| `Appearance` | `Standard` | Selects the button emphasis. |
| `Icon` | `null` | Optional icon content. |
| `IconPlacement` | `Left` | Places the icon relative to the label. |
| `CornerRadius` | `4` | Rounds the button surface. |

## State and behavior

When string content is truncated, Button can show the full text in an automatic tooltip. A tooltip supplied by the application takes precedence.

The button also changes appearance on hover, while pressed, when it has keyboard focus, and when disabled.

## Additional behavior

To compare `ControlAppearance` variants, open the Buttons or Selection page in the Gallery.

## Events

The inherited `Click` event reports activation.

## Related

- [C# how-to guide](../how-to/inputs-and-data.md)

## Reference

- [C# API reference](../api/Fluence.Wpf.Controls/Button.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GalleryButtonsPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GalleryButtonsPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/Button.cs)
- [Control catalog](../controls.md)
