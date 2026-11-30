# AnimatedIconSource

[C# API](../index.md) / [Fluence.Wpf.Icons](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Icons`

```csharp
public sealed class AnimatedIconSource : Freezable
```

Combines a static icon with named, reusable WPF storyboard transitions.

**Base type:** [`Freezable`](https://learn.microsoft.com/dotnet/api/system.windows.freezable) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Icons/AnimatedIconSource.cs)

## Constructors

<a id="api-d25e319b438f"></a>

### AnimatedIconSource

```csharp
public AnimatedIconSource()
```

Initializes an animated source with its own transition collection.

## Properties

<a id="api-5b765783e94b"></a>

### Icon

```csharp
public IconSource? Icon { get; set; }
```

Gets or sets the static icon that supplies the visual for each transition.

<a id="api-9eb01778e7cb"></a>

### Transitions

```csharp
public FreezableCollection<AnimatedIconTransition> Transitions { get; set; }
```

Gets or sets the transitions in matching order.

## Methods

<a id="api-6faf63297dd2"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [`Freezable` API](https://learn.microsoft.com/dotnet/api/system.windows.freezable).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-95a3f6f30893"></a>

### IconProperty

```csharp
public static readonly DependencyProperty IconProperty
```

Identifies the [Icon](AnimatedIconSource.md#api-5b765783e94b) dependency property.

<a id="api-0b98f0c023a5"></a>

### TransitionsProperty

```csharp
public static readonly DependencyProperty TransitionsProperty
```

Identifies the [Transitions](AnimatedIconSource.md#api-9eb01778e7cb) dependency property.

## Related types

- [Fluence.Wpf.Icons.AnimatedIconTransition](AnimatedIconTransition.md)
- [Fluence.Wpf.Icons.IconSource](IconSource.md)
