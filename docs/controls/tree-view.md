# TreeView

## Description

TreeView extends the WPF `TreeView` to display hierarchical items with optional multiple selection.

| Light | Dark |
| --- | --- |
| ![TreeView in light mode](../screenshots/controls/tree-view-light.png) | ![TreeView in dark mode](../screenshots/controls/tree-view-dark.png) |

### Expanded nodes

![TreeView with tree nodes expanded in light mode](../screenshots/controls/tree-view-light-expanded.png)

![TreeView with tree nodes expanded in dark mode](../screenshots/controls/tree-view-dark-expanded.png)

## Example usage

```xml
<fluence:TreeView>
    <fluence:TreeViewItem Header="Workspace" IsExpanded="True">
        <fluence:TreeViewItem Header="Pages" />
    </fluence:TreeViewItem>
</fluence:TreeView>
```

```csharp
var tree = new Fluence.Wpf.Controls.TreeView();
tree.Items.Add(new Fluence.Wpf.Controls.TreeViewItem { Header = "Workspace" });
```

## Key properties

| Property | Default | Purpose |
| --- | --- | --- |
| `SelectionMode` | `Single` | Selects single, multiple, or no selection. |
| `SelectedItems` | Empty collection | Stays the same list instance while the tree updates its contents. With a data adapter, it includes checked items even before their containers are realized. |
| `DataSelectionAdapter` | `null` | Supplies the complete hierarchy and persistent check state for data-owned Multiple selection. |

## State and behavior

In Multiple mode without an adapter, checking a branch applies the state to realized descendants. Collapsed data-bound descendants receive a pending check or uncheck when WPF creates their containers. Until then, their bound values and `SelectedItems` can omit the pending state. For a complete selection before expansion, implement `ITreeViewSelectionAdapter`: return every child in display order, read and persist each item's nullable check state, and raise `StateChanged` after external model changes. Set `DataSelectionAdapter` and bind generated `TreeViewItem.IsSelectionChecked` to that same model state. The adapter lets `SelectedItems` include checked descendants without realizing them. [Selection of unrealized descendants](https://github.com/sintaxasn/Fluence.Wpf/blob/main/KNOWN_ISSUES.md#treeview-selection-can-omit-unrealized-descendants)

## Events

Use the inherited `SelectedItemChanged` event for WPF single-selection changes.

## Related

- [C# how-to guide](../how-to/navigation-and-tabs.md)

## Parts

### TreeViewItem {#tree-view-item}

#### Description {#tree-view-item-description}

TreeViewItem represents an expandable node inside TreeView. The screenshots show `TreeViewItem` inside `TreeView`.

Use it for a node within a TreeView hierarchy.

See the parent control captures above for this part in context.

#### Example usage {#tree-view-item-example-usage}

```xml
<fluence:TreeView>
    <fluence:TreeViewItem Header="Workspace" IsExpanded="True">
        <fluence:TreeViewItem Header="Pages" />
    </fluence:TreeViewItem>
</fluence:TreeView>
```

#### State and behavior {#tree-view-item-state-and-behavior}

`IsExpanded` reveals children. In Multiple mode, `IsSelectionChecked` can be checked, unchecked, or indeterminate when a parent has mixed descendants.

#### Reference {#tree-view-item-reference}

- [C# API reference](../api/Fluence.Wpf.Controls/TreeViewItem.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GalleryTreesPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GalleryTreesPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/TreeViewItem.cs)
- [Control catalog](../controls.md)

## Additional behavior

`TreeView` uses physical scrolling by default. Set `VirtualizingPanel.IsVirtualizing="True"` on a height-constrained tree to opt in; use `VirtualizingPanel.VirtualizationMode="Recycling"` to reuse containers. In Multiple mode, also supply `DataSelectionAdapter` so check state survives container recycling and the template enables logical scrolling. Multiple mode without an adapter keeps the physical-scrolling fallback. Bind expansion state to the data model if it must survive recycling. [Multiple-selection virtualization limit](https://github.com/sintaxasn/Fluence.Wpf/blob/main/KNOWN_ISSUES.md#treeview-multiple-selection-can-realize-every-root-item)

## Reference

- [C# API reference](../api/Fluence.Wpf.Controls/TreeView.md)
- [Gallery XAML source](../../Fluence.Wpf.Demo/Pages/GalleryTreesPage.xaml)
- [Gallery C# source](../../Fluence.Wpf.Demo/Pages/GalleryTreesPage.xaml.cs)
- [Control source](../../Fluence.Wpf/Controls/TreeView.cs)
- [Control catalog](../controls.md)
