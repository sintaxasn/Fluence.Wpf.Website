# StaggeredPanel

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class StaggeredPanel : Panel
```

Places successive children in the shortest available column.

**Base type:** [`Panel`](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/StaggeredPanel.cs)

## Constructors

<a id="api-62ebf79720b7"></a>

### StaggeredPanel

```csharp
public StaggeredPanel()
```

Creates a new `StaggeredPanel` instance.

## Properties

<a id="api-f3bc582d3436"></a>

### ColumnSpacing

```csharp
public double ColumnSpacing { get; set; }
```

Gets or sets the horizontal space between columns.

<a id="api-674821f8b91b"></a>

### DesiredColumnWidth

```csharp
public double DesiredColumnWidth { get; set; }
```

Gets or sets the target width used to determine how many equal-width columns fit.

<a id="api-0d1c9814c890"></a>

### RowSpacing

```csharp
public double RowSpacing { get; set; }
```

Gets or sets the vertical space between successive children in a column.

## Methods

<a id="api-33cbfc60691c"></a>

### ArrangeOverride

```csharp
protected override Size ArrangeOverride(Size finalSize)
```

Documentation inherited from the [`Panel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel).

<a id="api-d3d386c02518"></a>

### MeasureOverride

```csharp
protected override Size MeasureOverride(Size availableSize)
```

Documentation inherited from the [`Panel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-fe2a95091a01"></a>

### ColumnSpacingProperty

```csharp
public static readonly DependencyProperty ColumnSpacingProperty
```

Identifies the [ColumnSpacing](StaggeredPanel.md#api-f3bc582d3436) dependency property.

<a id="api-70ab9d6d1367"></a>

### DesiredColumnWidthProperty

```csharp
public static readonly DependencyProperty DesiredColumnWidthProperty
```

Identifies the [DesiredColumnWidth](StaggeredPanel.md#api-674821f8b91b) dependency property.

<a id="api-695ca5378efc"></a>

### RowSpacingProperty

```csharp
public static readonly DependencyProperty RowSpacingProperty
```

Identifies the [RowSpacing](StaggeredPanel.md#api-0d1c9814c890) dependency property.
