# FlipView

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class FlipView : ListBox
```

Displays a single page from a selectable collection.

**Base type:** [`ListBox`](https://learn.microsoft.com/dotnet/api/system.windows.controls.listbox) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/FlipView.cs)

## Constructors

<a id="api-4154cb2abc1d"></a>

### FlipView

```csharp
public FlipView()
```

Creates a flip view.

## Properties

<a id="api-df18ac790483"></a>

### CanGoNext

```csharp
public bool CanGoNext { get; }
```

Gets a value indicating whether another item follows the selected item.

<a id="api-ec117ab20103"></a>

### CanGoPrevious

```csharp
public bool CanGoPrevious { get; }
```

Gets a value indicating whether another item precedes the selected item.

<a id="api-f0a5f4447680"></a>

### IsTransitionEnabled

```csharp
public bool IsTransitionEnabled { get; set; }
```

Gets or sets whether pages may fade in when system motion is enabled.

## Methods

<a id="api-1d32d2933bbe"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`ListBox` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.listbox).

<a id="api-38c21e7072f2"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [`ListBox` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.listbox).

<a id="api-a8a48f770de8"></a>

### OnItemsChanged

```csharp
protected override void OnItemsChanged(NotifyCollectionChangedEventArgs e)
```

Documentation inherited from the [`ListBox` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.listbox).

<a id="api-f1382cbc4e63"></a>

### OnKeyDown

```csharp
protected override void OnKeyDown(KeyEventArgs e)
```

Documentation inherited from the [`ListBox` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.listbox).

<a id="api-133e0214a85f"></a>

### OnSelectionChanged

```csharp
protected override void OnSelectionChanged(SelectionChangedEventArgs e)
```

Documentation inherited from the [`ListBox` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.listbox).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-7d9d4c2ea270"></a>

### CanGoNextProperty

```csharp
public static readonly DependencyProperty CanGoNextProperty
```

Identifies the read-only [CanGoNext](FlipView.md#api-df18ac790483) dependency property.

<a id="api-425e185a628b"></a>

### CanGoPreviousProperty

```csharp
public static readonly DependencyProperty CanGoPreviousProperty
```

Identifies the read-only [CanGoPrevious](FlipView.md#api-ec117ab20103) dependency property.

<a id="api-2108899c1381"></a>

### IsTransitionEnabledProperty

```csharp
public static readonly DependencyProperty IsTransitionEnabledProperty
```

Identifies the [IsTransitionEnabled](FlipView.md#api-f0a5f4447680) dependency property.
