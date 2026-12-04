# RadioMenuFlyoutItem

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class RadioMenuFlyoutItem : MenuItem
```

Represents an exclusive, checkable choice among menu items with the same group name.

**Remarks:** The group is scoped to the immediate menu or submenu. Invoking the selected item keeps it selected and still executes its command. An application may clear a selection explicitly.

**Base type:** [MenuItem](MenuItem.md)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/RadioMenuFlyoutItem.cs)

## Constructors

<a id="api-ee4c674002ec"></a>

### RadioMenuFlyoutItem

```csharp
public RadioMenuFlyoutItem()
```

Initializes a checkable menu item.

## Properties

<a id="api-26f7aad608aa"></a>

### GroupName

```csharp
public string GroupName { get; set; }
```

Gets or sets the case-sensitive group name within the immediate owner. The empty name groups otherwise unnamed choices in that owner.

## Methods

<a id="api-348b7e44d373"></a>

### OnChecked

```csharp
protected override void OnChecked(RoutedEventArgs e)
```

Documentation inherited from the [MenuItem API](MenuItem.md).

<a id="api-a385fa9f1fba"></a>

### OnClick

```csharp
protected override void OnClick()
```

Documentation inherited from the [MenuItem API](MenuItem.md).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-bfb890892379"></a>

### GroupNameProperty

```csharp
public static readonly DependencyProperty GroupNameProperty
```

Identifies the [GroupName](RadioMenuFlyoutItem.md#api-26f7aad608aa) dependency property.

## Related types

- [Fluence.Wpf.Controls.MenuItem](MenuItem.md)
