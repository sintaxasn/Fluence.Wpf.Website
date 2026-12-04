# RichTextEditor

Use `RichTextEditor` for formatted notes when plain text is not enough. The editor hosts a WPF `FlowDocument` and provides formatting controls above it.

## Appearance

| Light | Dark |
| --- | --- |
| ![RichTextEditor in Light](../screenshots/controls/rich-text-editor-light.png) | ![RichTextEditor in Dark](../screenshots/controls/rich-text-editor-dark.png) |

## Example

```xml
<fluence:RichTextEditor Height="180" AutomationProperties.Name="Review notes">
    <fluence:RichTextEditor.Document>
        <FlowDocument>
            <Paragraph>Write a review here.</Paragraph>
        </FlowDocument>
    </fluence:RichTextEditor.Document>
</fluence:RichTextEditor>
```

Give each editor its own `FlowDocument` instance; WPF documents have one visual owner. The toolbar is ready after the first layout. `IsReadOnly="True"` keeps the document visible and disables formatting actions. Use the underlying document for application-specific persistence or export.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryToolkitExtensionsPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/RichTextEditor.md)
- [Control source](../../Fluence.Wpf/Controls/RichTextEditor.cs)
