# ImageCropper

Use `ImageCropper` to choose a rectangle from a bitmap. `CropRectangle` uses source-image pixels, so the result does not depend on the size of the control on screen.

## Appearance

| Light | Dark |
| --- | --- |
| ![ImageCropper in Light](../screenshots/controls/image-cropper-light.png) | ![ImageCropper in Dark](../screenshots/controls/image-cropper-dark.png) |

## Example

```xml
<fluence:ImageCropper x:Name="PortraitCropper" Height="240" AspectRatio="1"
                      Source="{Binding PortraitBitmap}"
                      AutomationProperties.Name="Crop portrait" />
```

Bind `Source` to a `BitmapSource`. Set `AspectRatio` when the output must have a fixed shape. A person can drag or resize the selection and use arrow keys for smaller adjustments. When the image extends beyond the viewport, the resize handle follows the visible selection; use the full-image reset if the selection is fully clipped.

To save a PNG, open a writable stream and call `PortraitCropper.SaveCrop(stream)`. It returns `false` when no valid crop is available. Keep the stream open for the duration of the call.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryToolkitExtensionsPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/ImageCropper.md)
- [Control source](../../Fluence.Wpf/Controls/ImageCropper.cs)
