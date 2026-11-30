# MetadataItem

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class MetadataItem : Freezable
```

Describes a short metadata label and an optional action.

**Base type:** [`Freezable`](https://learn.microsoft.com/dotnet/api/system.windows.freezable) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/MetadataItem.cs)

## Constructors

<a id="api-274aa2b09878"></a>

### MetadataItem

```csharp
public MetadataItem()
```

Creates a new `MetadataItem` instance.

## Properties

<a id="api-3a328d28209b"></a>

### AccessibleLabel

```csharp
public string? AccessibleLabel { get; set; }
```

Gets or sets an optional label for assistive technology.

<a id="api-2b25d7d44098"></a>

### Command

```csharp
public ICommand? Command { get; set; }
```

Gets or sets the command that makes the label an actionable link.

<a id="api-5043102e6773"></a>

### CommandParameter

```csharp
public object? CommandParameter { get; set; }
```

Gets or sets the command parameter.

<a id="api-b39acee3219b"></a>

### Label

```csharp
public string Label { get; set; }
```

Gets or sets the visible label.

## Methods

<a id="api-6a871d5ea284"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [`Freezable` API](https://learn.microsoft.com/dotnet/api/system.windows.freezable).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-39039207d684"></a>

### AccessibleLabelProperty

```csharp
public static readonly DependencyProperty AccessibleLabelProperty
```

Identifies the [AccessibleLabel](MetadataItem.md#api-3a328d28209b) dependency property.

<a id="api-abafa04f9943"></a>

### CommandParameterProperty

```csharp
public static readonly DependencyProperty CommandParameterProperty
```

Identifies the [CommandParameter](MetadataItem.md#api-5043102e6773) dependency property.

<a id="api-efd8abd5d71e"></a>

### CommandProperty

```csharp
public static readonly DependencyProperty CommandProperty
```

Identifies the [Command](MetadataItem.md#api-2b25d7d44098) dependency property.

<a id="api-2bf429e04625"></a>

### LabelProperty

```csharp
public static readonly DependencyProperty LabelProperty
```

Identifies the [Label](MetadataItem.md#api-b39acee3219b) dependency property.
