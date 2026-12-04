---
title: "IncrementalPage<T>"
---

# IncrementalPage&lt;T&gt;

[C# API](../index.md) / [Fluence.Wpf.Collections](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Collections`

```csharp
public sealed class IncrementalPage<T>
```

A materialized page of items and its continuation state.

**Type parameter `T`:** The item type.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Collections/IncrementalPage.cs)

## Constructors

<a id="api-5301be132262"></a>

### IncrementalPage&lt;T&gt;

```csharp
public IncrementalPage(IEnumerable<T> items, object? continuation, bool hasMoreItems)
```

Copies the supplied items so the page can cross from the provider to the UI dispatcher.

**Parameter `items`:** The page's items, in display order.

**Parameter `continuation`:** An opaque token to pass back to the source.

**Parameter `hasMoreItems`:** Whether the source can provide another page.

## Properties

<a id="api-2cbae23ffac2"></a>

### Continuation

```csharp
public object? Continuation { get; }
```

Gets the opaque token for the next request.

<a id="api-3842d5690d15"></a>

### HasMoreItems

```csharp
public bool HasMoreItems { get; }
```

Gets a value indicating whether the source can provide another page.

<a id="api-5d765696c500"></a>

### Items

```csharp
public ReadOnlyCollection<T> Items { get; }
```

Gets the items in this page.
