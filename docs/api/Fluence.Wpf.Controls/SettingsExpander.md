# SettingsExpander

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class SettingsExpander : Expander
```

An expandable setting group with a templated collection of child settings.

**Base type:** [Expander](Expander.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/SettingsExpander.cs)

## Constructors

<a id="api-e4ead49d2ebf"></a>

### SettingsExpander

```csharp
public SettingsExpander()
```

Creates a new `SettingsExpander` instance.

## Properties

<a id="api-96db6fa48e88"></a>

### Description

```csharp
public string? Description { get; set; }
```

Gets or sets the group's optional secondary explanation.

<a id="api-3861c141dd6c"></a>

### ItemsSource

```csharp
public IEnumerable? ItemsSource { get; set; }
```

Gets or sets the settings in the group.

<a id="api-e23d70ab2d22"></a>

### ItemTemplate

```csharp
public DataTemplate? ItemTemplate { get; set; }
```

Gets or sets the template that renders each setting.

## Methods

<a id="api-2f3733b7c1aa"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [Expander API](Expander.md).

<a id="api-fde69a6a2b54"></a>

### OnCollapsed

```csharp
protected override void OnCollapsed()
```

Documentation inherited from the [Expander API](Expander.md).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-80b709b9cfc2"></a>

### DescriptionProperty

```csharp
public static readonly DependencyProperty DescriptionProperty
```

Identifies the [Description](SettingsExpander.md#api-96db6fa48e88) dependency property.

<a id="api-5a648e053900"></a>

### ItemsSourceProperty

```csharp
public static readonly DependencyProperty ItemsSourceProperty
```

Identifies the [ItemsSource](SettingsExpander.md#api-3861c141dd6c) dependency property.

<a id="api-c0fcbf1bf6d6"></a>

### ItemTemplateProperty

```csharp
public static readonly DependencyProperty ItemTemplateProperty
```

Identifies the [ItemTemplate](SettingsExpander.md#api-e23d70ab2d22) dependency property.

## Related types

- [Fluence.Wpf.Controls.Expander](Expander.md)
