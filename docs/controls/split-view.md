# SplitView

Use `SplitView` for a pane beside or over the main content. The pane can stay visible, collapse to a compact strip, or overlay the content when opened.

## Appearance

| Light | Dark |
| --- | --- |
| ![SplitView in Light](../screenshots/controls/split-view-light.png) | ![SplitView in Dark](../screenshots/controls/split-view-dark.png) |

## Example

```xml
<fluence:SplitView DisplayMode="Overlay" OpenPaneLength="240"
                   IsPaneOpen="{Binding IsProjectPaneOpen, Mode=TwoWay}">
    <fluence:SplitView.Pane>
        <StackPanel>
            <TextBlock Text="Projects" />
            <Button Content="Create project" />
        </StackPanel>
    </fluence:SplitView.Pane>
    <TextBlock Text="Select a project to begin" />
</fluence:SplitView>
```

Choose `Inline`, `Overlay`, `CompactInline`, or `CompactOverlay` with `DisplayMode`. `PanePlacement` moves the pane to the other side. Set `OpenPaneLength` and, for compact modes, `CompactPaneLength` to match the content. An open overlay keeps Tab navigation in the pane; Escape closes it unless a nested popup handles Escape first. Preserve a visible action that reopens a closed pane.

- [Control catalog](../controls.md#upstream-components)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryNavigationPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/SplitView.md)
- [Control source](../../Fluence.Wpf/Controls/SplitView.cs)
