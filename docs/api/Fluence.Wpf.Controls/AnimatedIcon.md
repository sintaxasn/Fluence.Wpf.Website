# AnimatedIcon

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class AnimatedIcon : Control
```

Plays local storyboard transitions between explicitly set icon states.

**Remarks:** A HoldEnd storyboard retains its final pose until the next state request or until the icon is unloaded or motion becomes unavailable.

**Base type:** [`Control`](https://learn.microsoft.com/dotnet/api/system.windows.controls.control) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/AnimatedIcon.cs)

## Constructors

<a id="api-cc5e33893307"></a>

### AnimatedIcon

```csharp
public AnimatedIcon()
```

Initializes an animated icon.

## Properties

<a id="api-85bd2a109e99"></a>

### Source

```csharp
public AnimatedIconSource? Source { get; set; }
```

Gets or sets the static icon and its transition definitions.

<a id="api-e5fa3b52f708"></a>

### State

```csharp
public string? State { get; set; }
```

Gets or sets the current named state.

## Methods

<a id="api-b011900d9593"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-091092493f1c"></a>

### SourceProperty

```csharp
public static readonly DependencyProperty SourceProperty
```

Identifies the [Source](AnimatedIcon.md#api-85bd2a109e99) dependency property.

<a id="api-7294c3d7db2b"></a>

### StateProperty

```csharp
public static readonly DependencyProperty StateProperty
```

Identifies the [State](AnimatedIcon.md#api-e5fa3b52f708) dependency property.

## Related types

- [Fluence.Wpf.Icons.AnimatedIconSource](../Fluence.Wpf.Icons/AnimatedIconSource.md)
