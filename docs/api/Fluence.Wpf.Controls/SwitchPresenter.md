# SwitchPresenter

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class SwitchPresenter : ContentControl
```

Presents the content and template of the first case equal to its current value.

**Remarks:** A case containing an element owned by another tree uses the fallback content. Share data and templates between presenters to produce independent elements.

**Base type:** [`ContentControl`](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/SwitchPresenter.cs)

## Constructors

<a id="api-3c577f96485c"></a>

### SwitchPresenter

```csharp
public SwitchPresenter()
```

Creates a presenter with an independent case collection.

## Properties

<a id="api-5a2223dd8a7e"></a>

### Cases

```csharp
public FreezableCollection<SwitchCase> Cases { get; }
```

Gets the cases in evaluation order.

<a id="api-f7ec2a01fafb"></a>

### DefaultContent

```csharp
public object? DefaultContent { get; set; }
```

Gets or sets the content to present if no case matches.

<a id="api-6994574cdde7"></a>

### DefaultContentTemplate

```csharp
public DataTemplate? DefaultContentTemplate { get; set; }
```

Gets or sets the template to use if no case matches.

<a id="api-590367478739"></a>

### Value

```csharp
public object? Value { get; set; }
```

Gets or sets the value to match. An unset binding falls back to the default content.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-a8cf2bf6470e"></a>

### CasesProperty

```csharp
public static readonly DependencyProperty CasesProperty
```

Identifies the [Cases](SwitchPresenter.md#api-5a2223dd8a7e) dependency property.

<a id="api-b5b4001c8c76"></a>

### DefaultContentProperty

```csharp
public static readonly DependencyProperty DefaultContentProperty
```

Identifies the [DefaultContent](SwitchPresenter.md#api-f7ec2a01fafb) dependency property.

<a id="api-83f2cb14bd25"></a>

### DefaultContentTemplateProperty

```csharp
public static readonly DependencyProperty DefaultContentTemplateProperty
```

Identifies the [DefaultContentTemplate](SwitchPresenter.md#api-6994574cdde7) dependency property.

<a id="api-ffeac075f2d2"></a>

### ValueProperty

```csharp
public static readonly DependencyProperty ValueProperty
```

Identifies the [Value](SwitchPresenter.md#api-590367478739) dependency property.

## Related types

- [Fluence.Wpf.Controls.SwitchCase](SwitchCase.md)
