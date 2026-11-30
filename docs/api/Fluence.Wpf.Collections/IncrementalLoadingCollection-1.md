---
title: "IncrementalLoadingCollection<T>"
---

# IncrementalLoadingCollection&lt;T&gt;

[C# API](../index.md) / [Fluence.Wpf.Collections](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Collections`

```csharp
public sealed class IncrementalLoadingCollection<T> : ObservableCollection<T>
```

An observable collection that appends pages on its owning WPF dispatcher.

**Remarks:** Construct and mutate the collection on the dispatcher that owns the binding. Requests run in order. Clearing the collection invalidates the active page and the queued requests from the previous generation.

**Type parameter `T`:** The item type.

**Base type:** [`ObservableCollection<T>`](https://learn.microsoft.com/dotnet/api/system.collections.objectmodel.observablecollection-1) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Collections/IncrementalLoadingCollection.cs)

## Constructors

<a id="api-b21b789371a0"></a>

### IncrementalLoadingCollection&lt;T&gt;

```csharp
public IncrementalLoadingCollection(IIncrementalPageSource<T> source)
```

Creates a collection using the current dispatcher and the supplied page source.

**Parameter `source`:** The source of item pages.

## Properties

<a id="api-f9c92f645053"></a>

### HasMoreItems

```csharp
public bool HasMoreItems { get; }
```

Gets a value indicating whether there might be another page.

## Methods

<a id="api-8fdc79687206"></a>

### ClearItems

```csharp
protected override void ClearItems()
```

Documentation inherited from the [`ObservableCollection<T>` API](https://learn.microsoft.com/dotnet/api/system.collections.objectmodel.observablecollection-1).

<a id="api-83a502b46eb0"></a>

### LoadMoreAsync

```csharp
public Task<int> LoadMoreAsync(CancellationToken cancellationToken = default)
```

Requests and appends the next page. If a collection observer interrupted the previous append, the request resumes at the first item that has not been inserted.

**Parameter `cancellationToken`:** Cancels the request or discards its result.

**Returns:** The number of items appended, or zero if no page was needed or the request was invalidated.

<a id="api-b96cc3f9a817"></a>

### Reset

```csharp
public void Reset()
```

Clears the items and makes the next request start at the beginning.

## Related types

- [Fluence.Wpf.Collections.IIncrementalPageSource&lt;T&gt;](IIncrementalPageSource-1.md)
