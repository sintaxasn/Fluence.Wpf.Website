# IconSource

[C# API](../index.md) / [Fluence.Wpf.Icons](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Icons`

```csharp
public abstract class IconSource : Freezable
```

Defines reusable data for an icon rendered by an icon source element.

**Base type:** [`Freezable`](https://learn.microsoft.com/dotnet/api/system.windows.freezable) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Icons/IconSource.cs)

## Constructors

<a id="api-7f4e6a02644f"></a>

### IconSource

```csharp
protected IconSource()
```

Creates a new `IconSource` instance.

## Properties

<a id="api-db0e07910637"></a>

### Stretch

```csharp
public Stretch Stretch { get; set; }
```

Gets or sets how the source fits its available bounds.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-b16b743d160e"></a>

### StretchProperty

```csharp
public static readonly DependencyProperty StretchProperty
```

Identifies the [Stretch](IconSource.md#api-db0e07910637) dependency property.
