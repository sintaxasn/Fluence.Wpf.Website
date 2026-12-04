# CommandBar

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class CommandBar : Control
```

Displays primary commands in a compact row and moves commands that do not fit into a menu.

**Base type:** [`Control`](https://learn.microsoft.com/dotnet/api/system.windows.controls.control) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/CommandBar.cs)

## Constructors

<a id="api-5ed48b2b9e8b"></a>

### CommandBar

```csharp
public CommandBar()
```

Initializes an empty command bar.

## Properties

<a id="api-bb6dd8467c0a"></a>

### PrimaryItemsSource

```csharp
public IEnumerable<CommandBarItem>? PrimaryItemsSource { get; set; }
```

Gets or sets the commands displayed in the primary bar in authored order. Compact commands that do not fit move into the overflow menu.

<a id="api-adea4d19906e"></a>

### SecondaryItemsSource

```csharp
public IEnumerable<CommandBarItem>? SecondaryItemsSource { get; set; }
```

Gets or sets the explicit overflow commands, which follow commands moved from the primary bar.

## Methods

<a id="api-9885b74019f3"></a>

### MeasureOverride

```csharp
protected override Size MeasureOverride(Size constraint)
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-cbe81e43c5b5"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-27a758c19e89"></a>

### PrimaryItemsSourceProperty

```csharp
public static readonly DependencyProperty PrimaryItemsSourceProperty
```

Identifies the [PrimaryItemsSource](CommandBar.md#api-bb6dd8467c0a) dependency property.

<a id="api-ead0d69f2056"></a>

### SecondaryItemsSourceProperty

```csharp
public static readonly DependencyProperty SecondaryItemsSourceProperty
```

Identifies the [SecondaryItemsSource](CommandBar.md#api-adea4d19906e) dependency property.

## Related types

- [Fluence.Wpf.Controls.CommandBarItem](CommandBarItem.md)
