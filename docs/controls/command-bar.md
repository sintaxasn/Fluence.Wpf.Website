# CommandBar

Use `CommandBar` when several related commands need a compact primary row and an overflow menu. Describe actions with `CommandBarItem` objects in `PrimaryItemsSource` or `SecondaryItemsSource`.

## Appearance

| Light | Dark |
| --- | --- |
| ![CommandBar in Light](../screenshots/controls/command-bar-light.png) | ![CommandBar in Dark](../screenshots/controls/command-bar-dark.png) |

## Example

```xml
<fluence:CommandBar Width="200">
    <fluence:CommandBar.PrimaryItemsSource>
        <fluence:CommandBarItemCollection>
            <fluence:CommandBarItem Label="Pin" Glyph="&#xE718;" IsToggle="True"
                                    OverflowPriority="10" Command="{Binding TogglePin}" />
            <fluence:CommandBarItem Label="Share" Glyph="&#xE72D;"
                                    Command="{Binding Share}" />
        </fluence:CommandBarItemCollection>
    </fluence:CommandBar.PrimaryItemsSource>
    <fluence:CommandBar.SecondaryItemsSource>
        <fluence:CommandBarItemCollection>
            <fluence:CommandBarItem Label="Details" Command="{Binding ShowDetails}" />
        </fluence:CommandBarItemCollection>
    </fluence:CommandBar.SecondaryItemsSource>
</fluence:CommandBar>
```

`CommandBarItemCollection` lets inline items inherit the bar's data context. When the bar narrows, items with lower `OverflowPriority` move to overflow first. A toggle item's `IsChecked` state belongs to the item, so it persists when its presentation moves. Keep a stable command object and bind `IsChecked` to the model when the state must survive rebuilding the collection.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryMenusPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/CommandBar.md)
- [Control source](../../Fluence.Wpf/Controls/CommandBar.cs)
