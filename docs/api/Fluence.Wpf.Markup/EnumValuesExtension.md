# EnumValuesExtension

[C# API](../index.md) / [Fluence.Wpf.Markup](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Markup`

```csharp
public sealed class EnumValuesExtension : MarkupExtension
```

Provides a read-only sequence of enum constants in their underlying numeric order.

**Remarks:** Aliases retain their positions in the enumeration. A nullable enum adds a null entry at the beginning.

**Base type:** [`MarkupExtension`](https://learn.microsoft.com/dotnet/api/system.windows.markup.markupextension) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Markup/EnumValuesExtension.cs)

## Constructors

<a id="api-448317829b5a"></a>

### EnumValuesExtension

```csharp
public EnumValuesExtension()
```

Initializes a new instance of the [EnumValuesExtension](EnumValuesExtension.md) class.

<a id="api-803d97b08237"></a>

### EnumValuesExtension

```csharp
public EnumValuesExtension(Type enumType)
```

Initializes a new instance of the [EnumValuesExtension](EnumValuesExtension.md) class with an enum type.

**Parameter `enumType`:** An enum or a nullable enum type.

## Properties

<a id="api-dd35fddbf351"></a>

### EnumType

```csharp
public Type? EnumType { get; set; }
```

Gets or sets the enum or nullable enum type to enumerate.

## Methods

<a id="api-966daedb7928"></a>

### ProvideValue

```csharp
public override object ProvideValue(IServiceProvider serviceProvider)
```

Documentation inherited from the [`MarkupExtension` API](https://learn.microsoft.com/dotnet/api/system.windows.markup.markupextension).
