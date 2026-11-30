# VirtualizingUniformGrid

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class VirtualizingUniformGrid : VirtualizingPanel, IScrollInfo
```

Lays out fixed-size item containers in rows and realizes the visible rows and a small cache.

**Remarks:** Use this panel in an ungrouped items control with a finite viewport and `CanContentScroll` enabled. Scroll offsets are in device-independent pixels. Unbounded width uses one column. Grouped items, disabled virtualization, and an unbounded or independently scrolled height use ordinary nonvirtualized layout.

**Base type:** [`VirtualizingPanel`](https://learn.microsoft.com/dotnet/api/system.windows.controls.virtualizingpanel) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/VirtualizingUniformGrid.cs)

## Constructors

<a id="api-9e19aab4a31a"></a>

### VirtualizingUniformGrid

```csharp
public VirtualizingUniformGrid()
```

Creates a new `VirtualizingUniformGrid` instance.

## Properties

<a id="api-43bd3daf4c4c"></a>

### ItemHeight

```csharp
public double ItemHeight { get; set; }
```

Gets or sets the fixed cell height in device-independent pixels.

<a id="api-4d40c9d0ade0"></a>

### ItemWidth

```csharp
public double ItemWidth { get; set; }
```

Gets or sets the fixed cell width in device-independent pixels.

## Methods

<a id="api-f0622ea92b88"></a>

### ArrangeOverride

```csharp
protected override Size ArrangeOverride(Size finalSize)
```

Documentation inherited from the [`VirtualizingPanel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.virtualizingpanel).

<a id="api-219fd7ae0416"></a>

### BringIndexIntoView

```csharp
protected override void BringIndexIntoView(int index)
```

Documentation inherited from the [`VirtualizingPanel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.virtualizingpanel).

<a id="api-47dcf761f35c"></a>

### MeasureOverride

```csharp
protected override Size MeasureOverride(Size availableSize)
```

Documentation inherited from the [`VirtualizingPanel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.virtualizingpanel).

<a id="api-50b5dc1eb953"></a>

### OnItemsChanged

```csharp
protected override void OnItemsChanged(object sender, ItemsChangedEventArgs args)
```

Documentation inherited from the [`VirtualizingPanel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.virtualizingpanel).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-202abc5869af"></a>

### ItemHeightProperty

```csharp
public static readonly DependencyProperty ItemHeightProperty
```

Identifies the fixed cell height dependency property.

<a id="api-4d400e08bb55"></a>

### ItemWidthProperty

```csharp
public static readonly DependencyProperty ItemWidthProperty
```

Identifies the fixed cell width dependency property.
