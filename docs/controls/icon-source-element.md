# IconSourceElement

Use `IconSourceElement` to display an icon definition that can be shared across several controls. Each element creates its own visual from the source.

## Appearance

| Light | Dark |
| --- | --- |
| ![IconSourceElement in Light](../screenshots/controls/icon-source-element-light.png) | ![IconSourceElement in Dark](../screenshots/controls/icon-source-element-dark.png) |

## Example

```xml
<StackPanel xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
            xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
            xmlns:fluence="http://schemas.fluencewpf.com">
    <StackPanel.Resources>
        <fluence:PathIconSource x:Key="ReportIcon" Data="M2,2 L14,2 14,14 2,14 Z" />
    </StackPanel.Resources>
    <fluence:IconSourceElement Width="20" Height="20"
                               Source="{StaticResource ReportIcon}" />
</StackPanel>
```

Use `PathIconSource`, `BitmapIconSource`, or `ImageIconSource` for the kind of asset you have. `PathIconSource` uses the presenting element's foreground brush. A bitmap icon uses that foreground as a mask by default; set `ShowAsMonochrome="False"` on the bitmap source to retain its original colors. Keep an accessible label on the button or other action that hosts an icon.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryButtonsPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/IconSourceElement.md)
- [Control source](../../Fluence.Wpf/Controls/IconSourceElement.cs)
