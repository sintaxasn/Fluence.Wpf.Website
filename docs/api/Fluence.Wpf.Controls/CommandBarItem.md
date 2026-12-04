# CommandBarItem

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class CommandBarItem : Freezable
```

Describes a command, toggle, or separator that a [CommandBar](CommandBar.md) can present in its main row or overflow menu.

**Base type:** [`Freezable`](https://learn.microsoft.com/dotnet/api/system.windows.freezable) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/CommandBarItem.cs)

## Constructors

<a id="api-18b54c3667ea"></a>

### CommandBarItem

```csharp
public CommandBarItem()
```

Creates a new `CommandBarItem` instance.

## Properties

<a id="api-a7e183c13162"></a>

### Command

```csharp
public ICommand? Command { get; set; }
```

Gets or sets the command invoked by either presentation.

<a id="api-c87d81114902"></a>

### CommandParameter

```csharp
public object? CommandParameter { get; set; }
```

Gets or sets the value passed to the command.

<a id="api-859e0e9fe0bb"></a>

### Glyph

```csharp
public string Glyph { get; set; }
```

Gets or sets a glyph from the Fluent icon font. When empty, the label is shown instead.

<a id="api-1a6cc35e1ae1"></a>

### IsChecked

```csharp
public bool IsChecked { get; set; }
```

Gets or sets the checked state shared by the primary and overflow presentations.

<a id="api-c76634103545"></a>

### IsEnabled

```csharp
public bool IsEnabled { get; set; }
```

Gets or sets whether an otherwise available command can be invoked.

<a id="api-6a1c3c7f10d6"></a>

### IsSeparator

```csharp
public bool IsSeparator { get; set; }
```

Gets or sets whether the item separates adjacent command groups.

<a id="api-92cd06c4a6cf"></a>

### IsToggle

```csharp
public bool IsToggle { get; set; }
```

Gets or sets whether the command keeps a checked state. Toggle commands remain writable.

<a id="api-b0b46f44a3d2"></a>

### Label

```csharp
public string Label { get; set; }
```

Gets or sets the display label and default accessible name.

<a id="api-76cb11478962"></a>

### OverflowPriority

```csharp
public int OverflowPriority { get; set; }
```

Gets or sets the priority for staying in the primary bar. Higher values stay visible longer.

## Methods

<a id="api-cd3e5a5d9cbe"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [`Freezable` API](https://learn.microsoft.com/dotnet/api/system.windows.freezable).

<a id="api-d0b8227e7e60"></a>

### FreezeCore

```csharp
protected override bool FreezeCore(bool isChecking)
```

Documentation inherited from the [`Freezable` API](https://learn.microsoft.com/dotnet/api/system.windows.freezable).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-33e7c0452766"></a>

### CommandParameterProperty

```csharp
public static readonly DependencyProperty CommandParameterProperty
```

Identifies the [CommandParameter](CommandBarItem.md#api-c87d81114902) dependency property.

<a id="api-eeb4dfe221a7"></a>

### CommandProperty

```csharp
public static readonly DependencyProperty CommandProperty
```

Identifies the [Command](CommandBarItem.md#api-a7e183c13162) dependency property.

<a id="api-3d7bc74ad661"></a>

### GlyphProperty

```csharp
public static readonly DependencyProperty GlyphProperty
```

Identifies the [Glyph](CommandBarItem.md#api-859e0e9fe0bb) dependency property.

<a id="api-19998a2a7eb8"></a>

### IsCheckedProperty

```csharp
public static readonly DependencyProperty IsCheckedProperty
```

Identifies the [IsChecked](CommandBarItem.md#api-1a6cc35e1ae1) dependency property.

<a id="api-ac0c1f2d736b"></a>

### IsEnabledProperty

```csharp
public static readonly DependencyProperty IsEnabledProperty
```

Identifies the [IsEnabled](CommandBarItem.md#api-c76634103545) dependency property.

<a id="api-a3fc77ae323d"></a>

### IsSeparatorProperty

```csharp
public static readonly DependencyProperty IsSeparatorProperty
```

Identifies the [IsSeparator](CommandBarItem.md#api-6a1c3c7f10d6) dependency property.

<a id="api-06a20304fad8"></a>

### IsToggleProperty

```csharp
public static readonly DependencyProperty IsToggleProperty
```

Identifies the [IsToggle](CommandBarItem.md#api-92cd06c4a6cf) dependency property.

<a id="api-12d3ae9c3795"></a>

### LabelProperty

```csharp
public static readonly DependencyProperty LabelProperty
```

Identifies the [Label](CommandBarItem.md#api-b0b46f44a3d2) dependency property.

<a id="api-12d2591ca3ee"></a>

### OverflowPriorityProperty

```csharp
public static readonly DependencyProperty OverflowPriorityProperty
```

Identifies the [OverflowPriority](CommandBarItem.md#api-76cb11478962) dependency property.
