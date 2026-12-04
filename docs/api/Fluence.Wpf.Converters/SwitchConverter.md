# SwitchConverter

[C# API](../index.md) / [Fluence.Wpf.Converters](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Converters`

```csharp
public sealed class SwitchConverter : IValueConverter
```

Converts a value to the content of its first equal case.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Converters/SwitchConverter.cs)

## Constructors

<a id="api-0fe9b4ea789d"></a>

### SwitchConverter

```csharp
public SwitchConverter()
```

Creates a new `SwitchConverter` instance.

## Properties

<a id="api-d0c8612e3c14"></a>

### Cases

```csharp
public IList<SwitchCase> Cases { get; }
```

Gets the cases in evaluation order.

<a id="api-a8935921281d"></a>

### DefaultValue

```csharp
public object? DefaultValue { get; set; }
```

Gets or sets the result returned when no case matches.

## Methods

<a id="api-e730b2f26d56"></a>

### Convert

```csharp
public object? Convert(object? value, Type targetType, object? parameter, CultureInfo culture)
```

Returns the matched data value or the default value. Element content uses the fallback value to avoid sharing one element across binding targets.

**Parameter `value`:** The value to match.

**Parameter `targetType`:** The binding target type.

**Parameter `parameter`:** The unused binding parameter.

**Parameter `culture`:** The unused binding culture. Matches use object equality.

**Returns:** The matched data, the default data, or `UnsetValue` if the default is an element.

<a id="api-3130a5ae0926"></a>

### ConvertBack

```csharp
public object ConvertBack(object? value, Type targetType, object? parameter, CultureInfo culture)
```

Leaves the source untouched because multiple cases may have the same content.

**Parameter `value`:** The binding target value.

**Parameter `targetType`:** The binding source type.

**Parameter `parameter`:** The unused binding parameter.

**Parameter `culture`:** The unused binding culture.

**Returns:** `DoNothing`.

## Related types

- [Fluence.Wpf.Controls.SwitchCase](../Fluence.Wpf.Controls/SwitchCase.md)
