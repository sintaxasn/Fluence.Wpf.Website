# TabViewTabReorderRequestedEventArgs

[C# API](../index.md) / [Fluence.Wpf](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf`

```csharp
public sealed class TabViewTabReorderRequestedEventArgs : RoutedEventArgs
```

Describes a requested move within one [TabView](../Fluence.Wpf.Controls/TabView.md).

**Parameter `source`:** The tab view receiving the request.

**Parameter `item`:** The item being moved.

**Parameter `oldIndex`:** The item's index before the move.

**Parameter `newIndex`:** The item's index after the move.

**Base type:** [`RoutedEventArgs`](https://learn.microsoft.com/dotnet/api/system.windows.routedeventargs) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/TabViewTabReorderRequestedEventArgs.cs)

## Constructors

<a id="api-8b693b726d76"></a>

### TabViewTabReorderRequestedEventArgs

```csharp
public TabViewTabReorderRequestedEventArgs(TabView source, object? item, int oldIndex, int newIndex)
```

Describes a requested move within one [TabView](../Fluence.Wpf.Controls/TabView.md).

**Parameter `source`:** The tab view receiving the request.

**Parameter `item`:** The item being moved.

**Parameter `oldIndex`:** The item's index before the move.

**Parameter `newIndex`:** The item's index after the move.

## Properties

<a id="api-e0b1b99a5aba"></a>

### Cancel

```csharp
public bool Cancel { get; set; }
```

Gets or sets whether the request should be canceled.

<a id="api-3c7f8122ae3a"></a>

### Item

```csharp
public object? Item { get; }
```

Gets the item to move.

<a id="api-55cae3561fa2"></a>

### NewIndex

```csharp
public int NewIndex { get; }
```

Gets the destination index in the resulting order.

<a id="api-380cb53e9fce"></a>

### OldIndex

```csharp
public int OldIndex { get; }
```

Gets the original item index.

## Methods

<a id="api-e4b3e9099864"></a>

### InvokeEventHandler

```csharp
protected override void InvokeEventHandler(Delegate genericHandler, object genericTarget)
```

Documentation inherited from the [`RoutedEventArgs` API](https://learn.microsoft.com/dotnet/api/system.windows.routedeventargs).

## Related types

- [Fluence.Wpf.Controls.TabView](../Fluence.Wpf.Controls/TabView.md)
