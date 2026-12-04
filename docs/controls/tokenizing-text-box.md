# TokenizingTextBox

Use `TokenizingTextBox` to collect short values such as recipients or tags. Completed tokens and the text still being typed are separate values.

## Appearance

| Light | Dark |
| --- | --- |
| ![TokenizingTextBox in Light](../screenshots/controls/tokenizing-text-box-light.png) | ![TokenizingTextBox in Dark](../screenshots/controls/tokenizing-text-box-dark.png) |

## Example

```xml
<fluence:TokenizingTextBox Tokens="{Binding Recipients}"
                           PlaceholderText="Add a recipient"
                           AutomationProperties.Name="Recipients" />
```

Bind `Tokens` to a writable `IList<string>`, such as an `ObservableCollection<string>`. The control uses its own collection when none is supplied. Enter commits pending text or the selected suggestion; comma, semicolon, and line breaks are separators by default. Set `TokenSeparators` to change that set. Removing a chip updates the underlying collection, including a sorted or filtered presentation. Label the field so the inner editor has an accessible name.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryToolkitExtensionsPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/TokenizingTextBox.md)
- [Control source](../../Fluence.Wpf/Controls/TokenizingTextBox.cs)
