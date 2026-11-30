# TabViewTabTransferRequestedEventArgs

[C# API](../index.md) / [Fluence.Wpf](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf`

```csharp
public sealed class TabViewTabTransferRequestedEventArgs : EventArgs
```

Describes an application-owned transfer between tab views.

**Base type:** [`EventArgs`](https://learn.microsoft.com/dotnet/api/system.eventargs) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/TabViewTabTransferRequestedEventArgs.cs)

## Properties

<a id="api-a9ceea6cb664"></a>

### Cancel

```csharp
public bool Cancel { get; set; }
```

Gets or sets whether the destination rejects the transfer.

<a id="api-8ec1799cc829"></a>

### Destination

```csharp
public TabView? Destination { get; }
```

Gets the destination view, or `null` for a tear-out request.

<a id="api-26a37594f57b"></a>

### Item

```csharp
public object Item { get; }
```

Gets the data item.

<a id="api-c3f2a75556b9"></a>

### NewIndex

```csharp
public int NewIndex { get; }
```

Gets the requested insertion index, or -1 for a tear-out request.

<a id="api-f45f72aba9aa"></a>

### OldIndex

```csharp
public int OldIndex { get; }
```

Gets the original index.

<a id="api-e98852fd6f05"></a>

### Source

```csharp
public TabView Source { get; }
```

Gets the source view.

## Related types

- [Fluence.Wpf.Controls.TabView](../Fluence.Wpf.Controls/TabView.md)
