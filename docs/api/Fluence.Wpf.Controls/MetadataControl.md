# MetadataControl

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class MetadataControl : ItemsControl
```

Displays a wrapping sequence of [MetadataItem](MetadataItem.md) labels and links.

**Base type:** [`ItemsControl`](https://learn.microsoft.com/dotnet/api/system.windows.controls.itemscontrol) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/MetadataControl.cs)

## Constructors

<a id="api-7b8191d12d70"></a>

### MetadataControl

```csharp
public MetadataControl()
```

Creates a new `MetadataControl` instance.

## Properties

<a id="api-a0876ef624eb"></a>

### AccessibleSeparator

```csharp
public string AccessibleSeparator { get; set; }
```

Gets or sets the separator spoken in the group name by assistive technology.

<a id="api-ec6bed179d4c"></a>

### Separator

```csharp
public string Separator { get; set; }
```

Gets or sets the text drawn between labels.

## Methods

<a id="api-fc535a441404"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`ItemsControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.itemscontrol).

<a id="api-88fd3ceb2d85"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [`ItemsControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.itemscontrol).

<a id="api-937f8384784f"></a>

### OnItemsChanged

```csharp
protected override void OnItemsChanged(NotifyCollectionChangedEventArgs e)
```

Documentation inherited from the [`ItemsControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.itemscontrol).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-0ebc7fb46187"></a>

### AccessibleSeparatorProperty

```csharp
public static readonly DependencyProperty AccessibleSeparatorProperty
```

Identifies the [AccessibleSeparator](MetadataControl.md#api-a0876ef624eb) dependency property.

<a id="api-a756d362c559"></a>

### SeparatorProperty

```csharp
public static readonly DependencyProperty SeparatorProperty
```

Identifies the [Separator](MetadataControl.md#api-ec6bed179d4c) dependency property.
