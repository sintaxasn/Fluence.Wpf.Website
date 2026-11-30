# SwitchCase

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class SwitchCase : Freezable
```

Associates an equality value with content and an optional content template.

**Base type:** [`Freezable`](https://learn.microsoft.com/dotnet/api/system.windows.freezable) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/SwitchCase.cs)

## Constructors

<a id="api-c9bbc1dd9bcb"></a>

### SwitchCase

```csharp
public SwitchCase()
```

Creates a new `SwitchCase` instance.

## Properties

<a id="api-b1a306a0cdae"></a>

### Content

```csharp
public object? Content { get; set; }
```

Gets or sets the content to show on a match.

<a id="api-8a6f61468f60"></a>

### ContentTemplate

```csharp
public DataTemplate? ContentTemplate { get; set; }
```

Gets or sets the template used to present the matching content.

**Remarks:** Share a data value and template to let each presenter create its own elements.

<a id="api-f7150122c6c3"></a>

### Value

```csharp
public object? Value { get; set; }
```

Gets or sets the value to match, including `null`.

## Methods

<a id="api-a479fdf12260"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [`Freezable` API](https://learn.microsoft.com/dotnet/api/system.windows.freezable).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-3fef468d61f9"></a>

### ContentProperty

```csharp
public static readonly DependencyProperty ContentProperty
```

Identifies the [Content](SwitchCase.md#api-b1a306a0cdae) dependency property.

<a id="api-c92a37c5ff8e"></a>

### ContentTemplateProperty

```csharp
public static readonly DependencyProperty ContentTemplateProperty
```

Identifies the [ContentTemplate](SwitchCase.md#api-8a6f61468f60) dependency property.

<a id="api-abeca34a55fd"></a>

### ValueProperty

```csharp
public static readonly DependencyProperty ValueProperty
```

Identifies the [Value](SwitchCase.md#api-f7150122c6c3) dependency property.
