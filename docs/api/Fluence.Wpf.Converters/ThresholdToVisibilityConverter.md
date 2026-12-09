# ThresholdToVisibilityConverter

[C# API](../index.md) / [Fluence.Wpf.Converters](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Converters`

```csharp
public sealed class ThresholdToVisibilityConverter : IValueConverter
```

Converts a finite number to a visibility by comparing it with an inclusive threshold.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Converters/ThresholdToVisibilityConverter.cs)

## Constructors

<a id="api-03a4b942aeb5"></a>

### ThresholdToVisibilityConverter

```csharp
public ThresholdToVisibilityConverter()
```

Creates a new `ThresholdToVisibilityConverter` instance.

## Properties

<a id="api-315fc35c032a"></a>

### Invert

```csharp
public bool Invert { get; set; }
```

Gets or sets whether values strictly below the threshold are visible instead.

<a id="api-899be22332bd"></a>

### Threshold

```csharp
public double Threshold { get; set; }
```

Gets or sets the threshold. A numeric converter parameter overrides this value.

## Methods

<a id="api-482f1fdeb9a1"></a>

### Convert

```csharp
public object Convert(object? value, Type targetType, object? parameter, CultureInfo culture)
```

Documentation inherited from the [`object` API](https://learn.microsoft.com/dotnet/api/system.object).

<a id="api-9987ab7c6dc3"></a>

### ConvertBack

```csharp
public object ConvertBack(object? value, Type targetType, object? parameter, CultureInfo culture)
```

Documentation inherited from the [`object` API](https://learn.microsoft.com/dotnet/api/system.object).
