# ColorPickerButton

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class ColorPickerButton : Button
```

A compact color swatch button that edits a bindable color in a light-dismiss flyout.

**Base type:** [Button](Button.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/ColorPickerButton.cs)

## Constructors

<a id="api-d89fc56ad943"></a>

### ColorPickerButton

```csharp
public ColorPickerButton()
```

Creates a color picker button.

## Properties

<a id="api-5832d072c407"></a>

### Color

```csharp
public Color Color { get; set; }
```

Gets or sets the color shown in the swatch and edited by the picker.

<a id="api-7ebbb11452a8"></a>

### IsAlphaEnabled

```csharp
public bool IsAlphaEnabled { get; set; }
```

Gets or sets whether the picker offers opacity editing.

## Methods

<a id="api-3b1c155d87b1"></a>

### OnClick

```csharp
protected override void OnClick()
```

Documentation inherited from the [Button API](Button.md).

<a id="api-65a99f0b9b5c"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [Button API](Button.md).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-a951adeca7ed"></a>

### ColorProperty

```csharp
public static readonly DependencyProperty ColorProperty
```

Identifies the [Color](ColorPickerButton.md#api-5832d072c407) dependency property.

<a id="api-1821dadc9900"></a>

### IsAlphaEnabledProperty

```csharp
public static readonly DependencyProperty IsAlphaEnabledProperty
```

Identifies the [IsAlphaEnabled](ColorPickerButton.md#api-7ebbb11452a8) dependency property.

## Related types

- [Fluence.Wpf.Controls.Button](Button.md)
