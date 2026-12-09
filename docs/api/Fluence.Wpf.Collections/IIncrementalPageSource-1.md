---
title: "IIncrementalPageSource<T>"
---

# IIncrementalPageSource&lt;T&gt;

[C# API](../index.md) / [Fluence.Wpf.Collections](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Collections`

```csharp
public interface IIncrementalPageSource<T>
```

Supplies consecutive pages to an [IncrementalLoadingCollection&lt;T&gt;](IncrementalLoadingCollection-1.md).

**Type parameter `T`:** The item type.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Collections/IIncrementalPageSource.cs)

## Methods

<a id="api-65a347aec3a8"></a>

### LoadPageAsync

```csharp
public abstract Task<IncrementalPage<T>> LoadPageAsync(object? continuation, CancellationToken cancellationToken)
```

Loads a page after the supplied continuation.

**Parameter `continuation`:** The previous page's continuation, or `null` for the first page.

**Parameter `cancellationToken`:** Cancels the request.

**Returns:** The items and state for the next request.

## Related types

- [Fluence.Wpf.Collections.IncrementalPage&lt;T&gt;](IncrementalPage-1.md)
