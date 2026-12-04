# BooleanToVisibilityConverter

[C# API](../index.md) / [Fluence.Wpf.Converters](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Converters`

```csharp
public sealed class BooleanToVisibilityConverter : IValueConverter
```

Converts a Boolean to a visible, hidden, or collapsed state.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Converters/BooleanToVisibilityConverter.cs)

## Constructors

<a id="api-3bfe036b88ad"></a>

### BooleanToVisibilityConverter

```csharp
public BooleanToVisibilityConverter()
```

Creates a new `BooleanToVisibilityConverter` instance.

## Properties

<a id="api-a563c6c09173"></a>

### FalseVisibility

```csharp
public Visibility FalseVisibility { get; set; }
```

Gets or sets the nonvisible state, which must be Hidden or Collapsed.

<a id="api-4e55d32f0da6"></a>

### Invert

```csharp
public bool Invert { get; set; }
```

Gets or sets whether to reverse the Boolean before conversion.

## Methods

<a id="api-4184365e1b39"></a>

### Convert

```csharp
public object Convert(object? value, Type targetType, object? parameter, CultureInfo culture)
```

Documentation inherited from the [`object` API](https://learn.microsoft.com/dotnet/api/system.object).

<a id="api-c879e65fc558"></a>

### ConvertBack

```csharp
public object ConvertBack(object? value, Type targetType, object? parameter, CultureInfo culture)
```

Documentation inherited from the [`object` API](https://learn.microsoft.com/dotnet/api/system.object).
