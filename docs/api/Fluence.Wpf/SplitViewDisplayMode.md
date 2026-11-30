# SplitViewDisplayMode

[C# API](../index.md) / [Fluence.Wpf](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf`

```csharp
public enum SplitViewDisplayMode
```

Defines how a SplitView pane uses space beside its content.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/SplitViewDisplayMode.cs)

## Values

<a id="api-835b04cefcf0"></a>

### CompactInline

```csharp
CompactInline = 3
```

The pane takes space beside the content in both states.

<a id="api-fc95b8662183"></a>

### CompactOverlay

```csharp
CompactOverlay = 2
```

The closed pane retains a compact strip and opens over the content.

<a id="api-e1f5f36c655a"></a>

### Inline

```csharp
Inline = 1
```

The open pane takes space beside the content.

<a id="api-a16fe7e3e583"></a>

### Overlay

```csharp
Overlay = 0
```

The open pane covers content and the closed pane uses no space.
