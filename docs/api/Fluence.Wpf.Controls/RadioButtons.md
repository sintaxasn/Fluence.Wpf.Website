# RadioButtons

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class RadioButtons : ListBox
```

Displays a selector with radio indicators and one selected option per group.

**Remarks:** Authored radio options use this control's selection while they belong to it. Their `GroupName` becomes effective again after removal.

**Base type:** [ListBox](ListBox.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/RadioButtons.cs)

## Constructors

<a id="api-73dd301a84bc"></a>

### RadioButtons

```csharp
public RadioButtons()
```

Initializes an independent group of radio options.

## Properties

<a id="api-d032231c886a"></a>

### Header

```csharp
public object? Header { get; set; }
```

Gets or sets the accessible and visible label for the group.

<a id="api-89bcd1378b2a"></a>

### HeaderTemplate

```csharp
public DataTemplate? HeaderTemplate { get; set; }
```

Gets or sets the template for the group label.

<a id="api-f0477e8b5572"></a>

### Orientation

```csharp
public Orientation Orientation { get; set; }
```

Gets or sets the primary layout direction for the options.

## Methods

<a id="api-cc051383c50c"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [ListBox API](ListBox.md).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-089f1bef35ba"></a>

### HeaderProperty

```csharp
public static readonly DependencyProperty HeaderProperty
```

Identifies the [Header](RadioButtons.md#api-d032231c886a) dependency property.

<a id="api-d76014dc4e8d"></a>

### HeaderTemplateProperty

```csharp
public static readonly DependencyProperty HeaderTemplateProperty
```

Identifies the [HeaderTemplate](RadioButtons.md#api-89bcd1378b2a) dependency property.

<a id="api-7544c986f555"></a>

### OrientationProperty

```csharp
public static readonly DependencyProperty OrientationProperty
```

Identifies the [Orientation](RadioButtons.md#api-f0477e8b5572) dependency property.

## Related types

- [Fluence.Wpf.Controls.ListBox](ListBox.md)
