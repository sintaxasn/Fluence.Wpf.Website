# ImageIconSource

[C# API](../index.md) / [Fluence.Wpf.Icons](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Icons`

```csharp
public sealed class ImageIconSource : IconSource
```

Defines an image icon that retains its original colors.

**Base type:** [IconSource](IconSource.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Icons/ImageIconSource.cs)

## Constructors

<a id="api-1fd24b2a8853"></a>

### ImageIconSource

```csharp
public ImageIconSource()
```

Creates a new `ImageIconSource` instance.

## Properties

<a id="api-735c6c44f723"></a>

### ImageSource

```csharp
public ImageSource? ImageSource { get; set; }
```

Gets or sets the image to display.

## Methods

<a id="api-9587edf81264"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [IconSource API](IconSource.md).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-899a6778287c"></a>

### ImageSourceProperty

```csharp
public static readonly DependencyProperty ImageSourceProperty
```

Identifies the [ImageSource](ImageIconSource.md#api-735c6c44f723) dependency property.

## Related types

- [Fluence.Wpf.Icons.IconSource](IconSource.md)
