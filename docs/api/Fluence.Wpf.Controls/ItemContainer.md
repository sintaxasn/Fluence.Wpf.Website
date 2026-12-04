# ItemContainer

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class ItemContainer : ContentControl
```

Presents an item with opt-in selection state and a distinct invocation action.

**Base type:** [`ContentControl`](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/ItemContainer.cs)

## Constructors

<a id="api-1beac4ec3d01"></a>

### ItemContainer

```csharp
public ItemContainer()
```

Creates an item container.

## Properties

<a id="api-4baeef731f46"></a>

### IsPressed

```csharp
public bool IsPressed { get; }
```

Gets a value indicating whether a pointer press is active.

<a id="api-1c64167ed8e1"></a>

### IsSelected

```csharp
public bool IsSelected { get; set; }
```

Gets or sets the item selection state. Invocation leaves this value to the owner.

## Methods

<a id="api-7a69ce02d76d"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-65a75770279a"></a>

### OnKeyDown

```csharp
protected override void OnKeyDown(KeyEventArgs e)
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-b63aef13c274"></a>

### OnLostMouseCapture

```csharp
protected override void OnLostMouseCapture(MouseEventArgs e)
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-b7eca2706c49"></a>

### OnMouseLeftButtonDown

```csharp
protected override void OnMouseLeftButtonDown(MouseButtonEventArgs e)
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-37259a2675c4"></a>

### OnMouseLeftButtonUp

```csharp
protected override void OnMouseLeftButtonUp(MouseButtonEventArgs e)
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

## Events

<a id="api-fa3d52a4333f"></a>

### Invoked

```csharp
public event EventHandler? Invoked
```

Occurs when the container is invoked by its own input or automation.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-c6943f887c0c"></a>

### IsPressedProperty

```csharp
public static readonly DependencyProperty IsPressedProperty
```

Identifies the read-only [IsPressed](ItemContainer.md#api-4baeef731f46) dependency property.

<a id="api-037b29698526"></a>

### IsSelectedProperty

```csharp
public static readonly DependencyProperty IsSelectedProperty
```

Identifies the [IsSelected](ItemContainer.md#api-1c64167ed8e1) dependency property.
