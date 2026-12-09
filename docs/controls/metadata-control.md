# MetadataControl

Add a `MetadataItem` for each detail you want in a `MetadataControl`, such as a file's name, format, or reading time. The control displays them together on one line.

## Appearance

| Light | Dark |
| --- | --- |
| ![MetadataControl in Light](../screenshots/controls/metadata-control-light.png) | ![MetadataControl in Dark](../screenshots/controls/metadata-control-dark.png) |

## Example

```xml
<fluence:MetadataControl Separator=" / " AccessibleSeparator=", ">
    <fluence:MetadataItem Label="Quarterly report" />
    <fluence:MetadataItem Label="PDF" AccessibleLabel="PDF document" />
    <fluence:MetadataItem Label="4 min" AccessibleLabel="Four minutes to read" />
</fluence:MetadataControl>
```

`Separator` controls the visual joiner. `AccessibleSeparator` and each item's optional `AccessibleLabel` give screen readers a more natural phrase without changing what is shown. Keep the line short; for detailed metadata, use a labeled list or table.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryDataPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/MetadataControl.md)
- [Control source](../../Fluence.Wpf/Controls/MetadataControl.cs)
