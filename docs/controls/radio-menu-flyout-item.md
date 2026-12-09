# RadioMenuFlyoutItem

Use `RadioMenuFlyoutItem` for a mutually exclusive choice inside a menu. Give peer items the same `GroupName` and set one initial `IsChecked` value.

## Appearance

| Light | Dark |
| --- | --- |
| ![RadioMenuFlyoutItem in Light](../screenshots/controls/radio-menu-flyout-item-light.png) | ![RadioMenuFlyoutItem in Dark](../screenshots/controls/radio-menu-flyout-item-dark.png) |

## Example

```xml
<Menu>
    <MenuItem Header="View">
        <fluence:RadioMenuFlyoutItem Header="Compact" GroupName="ViewLayout" />
        <fluence:RadioMenuFlyoutItem Header="Comfortable" GroupName="ViewLayout"
                                      IsChecked="True" />
    </MenuItem>
</Menu>
```

The item uses the normal `MenuItem` click behavior and a radio bullet for its checked state. Scope the group to the owning menu; a matching name in another menu does not make one global choice. Handle `Click` or bind a command to apply the selected layout to your application.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryMenusPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/RadioMenuFlyoutItem.md)
- [Control source](../../Fluence.Wpf/Controls/RadioMenuFlyoutItem.cs)
