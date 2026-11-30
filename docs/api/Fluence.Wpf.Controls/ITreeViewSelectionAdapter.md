# ITreeViewSelectionAdapter

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public interface ITreeViewSelectionAdapter
```

Supplies the complete synchronous data hierarchy and persistent check state for virtualized multiple selection. The caller binds each generated item's [IsSelectionChecked](TreeViewItem.md#api-94d36e766197) to the same state.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/ITreeViewSelectionAdapter.cs)

## Methods

<a id="api-95396e7d30fe"></a>

### GetChecked

```csharp
public abstract bool? GetChecked(object item)
```

Gets the persistent checked state of an item.

**Parameter `item`:** The data item.

<a id="api-1f4180162267"></a>

### GetChildren

```csharp
public abstract IEnumerable GetChildren(object item)
```

Returns every child shown by the item's hierarchical template, in display order.

**Parameter `item`:** The data item.

<a id="api-3d4c9de458ea"></a>

### SetChecked

```csharp
public abstract void SetChecked(object item, bool? value)
```

Persists the checked state of an item and notifies its template binding.

**Parameter `item`:** The data item.

**Parameter `value`:** The checked state.

## Events

<a id="api-264acb2c61d9"></a>

### StateChanged

```csharp
public event EventHandler<EventArgs>? StateChanged
```

Raised after a child collection or checked state changes outside the tree.
