# AnimatedIconTransition

[C# API](../index.md) / [Fluence.Wpf.Icons](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Icons`

```csharp
public sealed class AnimatedIconTransition : Freezable
```

Defines a finite storyboard for an animated icon state change.

**Base type:** [`Freezable`](https://learn.microsoft.com/dotnet/api/system.windows.freezable) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Icons/AnimatedIconTransition.cs)

## Constructors

<a id="api-c13833912243"></a>

### AnimatedIconTransition

```csharp
public AnimatedIconTransition()
```

Creates a new `AnimatedIconTransition` instance.

## Properties

<a id="api-4114c50851d6"></a>

### FromState

```csharp
public string? FromState { get; set; }
```

Gets or sets the exact prior state. A null value matches any prior state.

<a id="api-3806429cc4f8"></a>

### Storyboard

```csharp
public Storyboard? Storyboard { get; set; }
```

Gets or sets the finite storyboard applied to the local icon host.

**Remarks:** Put the target property on each double animation. Use Opacity or RenderTransform.Angle without a target object or name. HoldEnd keeps the final pose until the next state change.

<a id="api-ab4421ce8f95"></a>

### ToState

```csharp
public string? ToState { get; set; }
```

Gets or sets the exact destination state. A null value matches the unset state.

## Methods

<a id="api-3dcf3efcc13f"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [`Freezable` API](https://learn.microsoft.com/dotnet/api/system.windows.freezable).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-894aff7af61a"></a>

### FromStateProperty

```csharp
public static readonly DependencyProperty FromStateProperty
```

Identifies the [FromState](AnimatedIconTransition.md#api-4114c50851d6) dependency property.

<a id="api-134c86d53056"></a>

### StoryboardProperty

```csharp
public static readonly DependencyProperty StoryboardProperty
```

Identifies the [Storyboard](AnimatedIconTransition.md#api-3806429cc4f8) dependency property.

<a id="api-bc1a1e01f644"></a>

### ToStateProperty

```csharp
public static readonly DependencyProperty ToStateProperty
```

Identifies the [ToState](AnimatedIconTransition.md#api-ab4421ce8f95) dependency property.
