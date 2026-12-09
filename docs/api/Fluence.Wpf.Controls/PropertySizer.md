# PropertySizer

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class PropertySizer : RangeBase
```

Changes a bounded numeric property using a pointer drag or the keyboard.

**Remarks:** Bind `Value` to a width, height, or other numeric property. Each device-independent pixel of pointer travel changes the value by one.

**Base type:** [`RangeBase`](https://learn.microsoft.com/dotnet/api/system.windows.controls.primitives.rangebase) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/PropertySizer.cs)

## Constructors

<a id="api-201a04ed9fc8"></a>

### PropertySizer

```csharp
public PropertySizer()
```

Initializes a property sizer.

## Properties

<a id="api-1028813990a0"></a>

### IsDirectionReversed

```csharp
public bool IsDirectionReversed { get; set; }
```

Gets or sets whether input along the sizing axis decreases the value instead of increasing it.

<a id="api-15f5db60b3c0"></a>

### Orientation

```csharp
public Orientation Orientation { get; set; }
```

Gets or sets the axis along which moving the pointer changes the value.

## Methods

<a id="api-67d52d300a3c"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`RangeBase` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.primitives.rangebase).

<a id="api-9bf9736e9215"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [`RangeBase` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.primitives.rangebase).

<a id="api-d14b7b14be12"></a>

### OnPreviewKeyDown

```csharp
protected override void OnPreviewKeyDown(KeyEventArgs e)
```

Documentation inherited from the [`RangeBase` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.primitives.rangebase).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-64e880899780"></a>

### IsDirectionReversedProperty

```csharp
public static readonly DependencyProperty IsDirectionReversedProperty
```

Identifies the [IsDirectionReversed](PropertySizer.md#api-1028813990a0) dependency property.

<a id="api-af4c562e0e77"></a>

### OrientationProperty

```csharp
public static readonly DependencyProperty OrientationProperty
```

Identifies the [Orientation](PropertySizer.md#api-15f5db60b3c0) dependency property.
