# AppBarToggleButton

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class AppBarToggleButton : ToggleButton
```

Represents a compact toggle command with an icon and accessible label.

**Base type:** [ToggleButton](ToggleButton.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/AppBarToggleButton.cs)

## Constructors

<a id="api-2f2023d8d033"></a>

### AppBarToggleButton

```csharp
public AppBarToggleButton()
```

Creates a new `AppBarToggleButton` instance.

## Properties

<a id="api-ceb42664864d"></a>

### Icon

```csharp
public object? Icon { get; set; }
```

Gets or sets the compact command icon, typically a [FontIcon](FontIcon.md).

<a id="api-a1b228f3e1e9"></a>

### Label

```csharp
public string Label { get; set; }
```

Gets or sets the command label used as tooltip and default accessible name.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-39c459cfbe70"></a>

### IconProperty

```csharp
public static readonly DependencyProperty IconProperty
```

Identifies the [Icon](AppBarToggleButton.md#api-ceb42664864d) dependency property.

<a id="api-d72f71577410"></a>

### LabelProperty

```csharp
public static readonly DependencyProperty LabelProperty
```

Identifies the [Label](AppBarToggleButton.md#api-a1b228f3e1e9) dependency property.

## Related types

- [Fluence.Wpf.Controls.ToggleButton](ToggleButton.md)
