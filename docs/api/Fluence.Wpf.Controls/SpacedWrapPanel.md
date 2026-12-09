# SpacedWrapPanel

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class SpacedWrapPanel : Panel
```

Wraps children into rows or columns with independent spacing and padding.

**Base type:** [`Panel`](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/SpacedWrapPanel.cs)

## Constructors

<a id="api-815dd0cedc03"></a>

### SpacedWrapPanel

```csharp
public SpacedWrapPanel()
```

Creates a new `SpacedWrapPanel` instance.

## Properties

<a id="api-768091462167"></a>

### HorizontalSpacing

```csharp
public double HorizontalSpacing { get; set; }
```

Gets or sets the horizontal spacing in device-independent pixels.

<a id="api-256cff3487ab"></a>

### Orientation

```csharp
public Orientation Orientation { get; set; }
```

Gets or sets the direction in which children are added to each line.

<a id="api-017c6005e2b3"></a>

### Padding

```csharp
public Thickness Padding { get; set; }
```

Gets or sets the space between the panel edges and its children.

<a id="api-11ae08e189d3"></a>

### StretchMode

```csharp
public WrapPanelStretchMode StretchMode { get; set; }
```

Gets or sets how the final visible child on each line uses remaining space.

<a id="api-338c3fddc4fe"></a>

### VerticalSpacing

```csharp
public double VerticalSpacing { get; set; }
```

Gets or sets the vertical spacing in device-independent pixels.

## Methods

<a id="api-96230f682a40"></a>

### ArrangeOverride

```csharp
protected override Size ArrangeOverride(Size finalSize)
```

Documentation inherited from the [`Panel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel).

<a id="api-673fee5b4766"></a>

### MeasureOverride

```csharp
protected override Size MeasureOverride(Size availableSize)
```

Documentation inherited from the [`Panel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-5b6f1d1aa6c4"></a>

### HorizontalSpacingProperty

```csharp
public static readonly DependencyProperty HorizontalSpacingProperty
```

Identifies the [HorizontalSpacing](SpacedWrapPanel.md#api-768091462167) dependency property.

<a id="api-d0e00f8adcb9"></a>

### OrientationProperty

```csharp
public static readonly DependencyProperty OrientationProperty
```

Identifies the [Orientation](SpacedWrapPanel.md#api-256cff3487ab) dependency property.

<a id="api-3f4e830c3085"></a>

### PaddingProperty

```csharp
public static readonly DependencyProperty PaddingProperty
```

Identifies the [Padding](SpacedWrapPanel.md#api-017c6005e2b3) dependency property.

<a id="api-6d75af192dd7"></a>

### StretchModeProperty

```csharp
public static readonly DependencyProperty StretchModeProperty
```

Identifies the [StretchMode](SpacedWrapPanel.md#api-11ae08e189d3) dependency property.

<a id="api-8629e0a31bcc"></a>

### VerticalSpacingProperty

```csharp
public static readonly DependencyProperty VerticalSpacingProperty
```

Identifies the [VerticalSpacing](SpacedWrapPanel.md#api-338c3fddc4fe) dependency property.

## Related types

- [Fluence.Wpf.WrapPanelStretchMode](../Fluence.Wpf/WrapPanelStretchMode.md)
