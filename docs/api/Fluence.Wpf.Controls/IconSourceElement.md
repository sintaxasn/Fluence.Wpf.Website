# IconSourceElement

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class IconSourceElement : Control
```

Renders reusable path, bitmap, and image icon definitions as independent visuals.

**Base type:** [`Control`](https://learn.microsoft.com/dotnet/api/system.windows.controls.control) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/IconSourceElement.cs)

## Constructors

<a id="api-9a2cafcb0c2a"></a>

### IconSourceElement

```csharp
public IconSourceElement()
```

Creates a new `IconSourceElement` instance.

## Properties

<a id="api-8bdae9ef5c1a"></a>

### Source

```csharp
public IconSource? Source { get; set; }
```

Gets or sets the icon definition.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-d97691ea50ff"></a>

### SourceProperty

```csharp
public static readonly DependencyProperty SourceProperty
```

Identifies the [Source](IconSourceElement.md#api-8bdae9ef5c1a) dependency property.

## Related types

- [Fluence.Wpf.Icons.IconSource](../Fluence.Wpf.Icons/IconSource.md)
