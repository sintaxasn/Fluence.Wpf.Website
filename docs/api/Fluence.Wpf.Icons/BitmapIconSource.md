# BitmapIconSource

[C# API](../index.md) / [Fluence.Wpf.Icons](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Icons`

```csharp
public sealed class BitmapIconSource : IconSource
```

Defines a bitmap that can use the presenting element's foreground through its alpha channel.

**Base type:** [IconSource](IconSource.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Icons/BitmapIconSource.cs)

## Constructors

<a id="api-6012a2aaf2e7"></a>

### BitmapIconSource

```csharp
public BitmapIconSource()
```

Creates a new `BitmapIconSource` instance.

## Properties

<a id="api-bf3b5f662a27"></a>

### ImageSource

```csharp
public ImageSource? ImageSource { get; set; }
```

Gets or sets the bitmap, including its alpha channel.

<a id="api-6670d937c1d6"></a>

### ShowAsMonochrome

```csharp
public bool ShowAsMonochrome { get; set; }
```

Gets or sets whether the bitmap's alpha masks the foreground. The default is `true`.

## Methods

<a id="api-99079a935a61"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [IconSource API](IconSource.md).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-ae78af69d6f9"></a>

### ImageSourceProperty

```csharp
public static readonly DependencyProperty ImageSourceProperty
```

Identifies the [ImageSource](BitmapIconSource.md#api-bf3b5f662a27) dependency property.

<a id="api-a0640db903d3"></a>

### ShowAsMonochromeProperty

```csharp
public static readonly DependencyProperty ShowAsMonochromeProperty
```

Identifies the [ShowAsMonochrome](BitmapIconSource.md#api-6670d937c1d6) dependency property.

## Related types

- [Fluence.Wpf.Icons.IconSource](IconSource.md)
