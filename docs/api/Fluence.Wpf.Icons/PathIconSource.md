# PathIconSource

[C# API](../index.md) / [Fluence.Wpf.Icons](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Icons`

```csharp
public sealed class PathIconSource : IconSource
```

Defines geometry filled with the foreground brush of the presenting element.

**Base type:** [IconSource](IconSource.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Icons/PathIconSource.cs)

## Constructors

<a id="api-0cef6ace6843"></a>

### PathIconSource

```csharp
public PathIconSource()
```

Creates a new `PathIconSource` instance.

## Properties

<a id="api-c31328566c42"></a>

### Data

```csharp
public Geometry? Data { get; set; }
```

Gets or sets the icon geometry.

## Methods

<a id="api-59f072fb537d"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [IconSource API](IconSource.md).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-b38aad0fad99"></a>

### DataProperty

```csharp
public static readonly DependencyProperty DataProperty
```

Identifies the [Data](PathIconSource.md#api-c31328566c42) dependency property.

## Related types

- [Fluence.Wpf.Icons.IconSource](IconSource.md)
