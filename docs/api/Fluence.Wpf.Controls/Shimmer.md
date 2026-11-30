# Shimmer

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class Shimmer : ContentControl
```

Shows a shaped loading placeholder with an optional moving sheen. In the stock template, content and placeholder fade in place as loading changes. The first render and reduced-motion or High Contrast states switch immediately.

**Remarks:** Custom templates can wrap `PART_Content` in a `PART_ContentGate` Grid that disables input while [IsActive](Shimmer.md#api-bec7fe9d3e7c) is true to opt into the crossfade. Without that gate, loading changes switch immediately so content cannot receive input.

**Base type:** [`ContentControl`](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/Shimmer.cs)

## Constructors

<a id="api-33ddbdedaed5"></a>

### Shimmer

```csharp
public Shimmer()
```

Initializes a loading placeholder.

## Properties

<a id="api-0435248a27bc"></a>

### CornerRadius

```csharp
public CornerRadius CornerRadius { get; set; }
```

Gets or sets the corner radius of the placeholder and its highlight.

<a id="api-bec7fe9d3e7c"></a>

### IsActive

```csharp
public bool IsActive { get; set; }
```

Gets or sets whether the loading placeholder is shown instead of the content. Content becomes inert as soon as loading starts. The stock template crossfades content and placeholder after load unless motion is disabled or High Contrast is active.

<a id="api-0b50f73d2418"></a>

### ShimmerDuration

```csharp
public TimeSpan ShimmerDuration { get; set; }
```

Gets or sets one full sheen cycle, including the quiet interval after the sweep.

<a id="api-af9d236c515c"></a>

### ShimmerOpacity

```csharp
public double ShimmerOpacity { get; set; }
```

Gets or sets the opacity of the moving highlight, from zero to one.

<a id="api-1041e46c410a"></a>

### ShimmerWidth

```csharp
public double ShimmerWidth { get; set; }
```

Gets or sets the maximum width of the moving highlight, in device-independent pixels.

## Methods

<a id="api-bccf3e00d26e"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-99300d1db910"></a>

### OnRenderSizeChanged

```csharp
protected override void OnRenderSizeChanged(SizeChangedInfo sizeInfo)
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-bc532396974e"></a>

### CornerRadiusProperty

```csharp
public static readonly DependencyProperty CornerRadiusProperty
```

Identifies the [CornerRadius](Shimmer.md#api-0435248a27bc) dependency property.

<a id="api-7400cbf496e2"></a>

### IsActiveProperty

```csharp
public static readonly DependencyProperty IsActiveProperty
```

Identifies the [IsActive](Shimmer.md#api-bec7fe9d3e7c) dependency property.

<a id="api-ace909263818"></a>

### ShimmerDurationProperty

```csharp
public static readonly DependencyProperty ShimmerDurationProperty
```

Identifies the [ShimmerDuration](Shimmer.md#api-0b50f73d2418) dependency property.

<a id="api-9763c14c38d0"></a>

### ShimmerOpacityProperty

```csharp
public static readonly DependencyProperty ShimmerOpacityProperty
```

Identifies the [ShimmerOpacity](Shimmer.md#api-af9d236c515c) dependency property.

<a id="api-b3313a617ebf"></a>

### ShimmerWidthProperty

```csharp
public static readonly DependencyProperty ShimmerWidthProperty
```

Identifies the [ShimmerWidth](Shimmer.md#api-1041e46c410a) dependency property.
