# SettingsCard

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class SettingsCard : ContentControl
```

Presents a setting with an icon, label, secondary text, and independent content or action.

**Base type:** [`ContentControl`](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/SettingsCard.cs)

## Constructors

<a id="api-b99ade9a5339"></a>

### SettingsCard

```csharp
public SettingsCard()
```

Creates a new `SettingsCard` instance.

## Properties

<a id="api-175cad868f79"></a>

### Command

```csharp
public ICommand? Command { get; set; }
```

Gets or sets the optional command invoked from the label region.

<a id="api-ff4db038994c"></a>

### CommandParameter

```csharp
public object? CommandParameter { get; set; }
```

Gets or sets the parameter passed to the command.

<a id="api-db3274eef5e2"></a>

### CommandTarget

```csharp
public IInputElement? CommandTarget { get; set; }
```

Gets or sets the target for a routed command.

<a id="api-670cd8ae8280"></a>

### Description

```csharp
public string? Description { get; set; }
```

Gets or sets the optional secondary explanation.

<a id="api-981c7714f5f1"></a>

### Header

```csharp
public string? Header { get; set; }
```

Gets or sets the visible label.

<a id="api-971ceb2b081a"></a>

### Icon

```csharp
public object? Icon { get; set; }
```

Gets or sets the leading icon content.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-f579b6cc2546"></a>

### CommandParameterProperty

```csharp
public static readonly DependencyProperty CommandParameterProperty
```

Identifies the [CommandParameter](SettingsCard.md#api-ff4db038994c) dependency property.

<a id="api-f6c0c2060070"></a>

### CommandProperty

```csharp
public static readonly DependencyProperty CommandProperty
```

Identifies the [Command](SettingsCard.md#api-175cad868f79) dependency property.

<a id="api-08740b795ef9"></a>

### CommandTargetProperty

```csharp
public static readonly DependencyProperty CommandTargetProperty
```

Identifies the [CommandTarget](SettingsCard.md#api-db3274eef5e2) dependency property.

<a id="api-cc93b94a8cce"></a>

### DescriptionProperty

```csharp
public static readonly DependencyProperty DescriptionProperty
```

Identifies the [Description](SettingsCard.md#api-670cd8ae8280) dependency property.

<a id="api-1e72c714bc1d"></a>

### HeaderProperty

```csharp
public static readonly DependencyProperty HeaderProperty
```

Identifies the [Header](SettingsCard.md#api-981c7714f5f1) dependency property.

<a id="api-490f12e32a9a"></a>

### IconProperty

```csharp
public static readonly DependencyProperty IconProperty
```

Identifies the [Icon](SettingsCard.md#api-971ceb2b081a) dependency property.
