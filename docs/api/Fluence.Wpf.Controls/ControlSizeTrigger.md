# ControlSizeTrigger

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public static class ControlSizeTrigger
```

Publishes an attached breakpoint state based on the size of a loaded element.

**Remarks:** Minima are inclusive and maxima are exclusive. Dimensions are device-independent pixels. Bind another element to the result when changing styles to avoid resizing the observed element in response to itself.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/ControlSizeTrigger.cs)

## Methods

<a id="api-2f26bbb3f260"></a>

### GetIsActive

```csharp
public static bool GetIsActive(FrameworkElement element)
```

Gets whether the observed element is loaded and its size matches every bound.

**Parameter `element`:** The element whose layout size is being observed.

**Returns:** The active breakpoint state.

<a id="api-7ffbc66a5181"></a>

### GetIsEnabled

```csharp
public static bool GetIsEnabled(FrameworkElement element)
```

Gets whether the element reports its breakpoint state.

**Parameter `element`:** The element being observed.

**Returns:** Whether the trigger is enabled.

<a id="api-f7e725238aa2"></a>

### GetMaxHeight

```csharp
public static double GetMaxHeight(FrameworkElement element)
```

Gets the exclusive maximum height.

**Parameter `element`:** The element being observed.

**Returns:** The maximum height in device-independent pixels.

<a id="api-a7fcffacc746"></a>

### GetMaxWidth

```csharp
public static double GetMaxWidth(FrameworkElement element)
```

Gets the exclusive maximum width.

**Parameter `element`:** The element being observed.

**Returns:** The maximum width in device-independent pixels.

<a id="api-c028fe954152"></a>

### GetMinHeight

```csharp
public static double GetMinHeight(FrameworkElement element)
```

Gets the inclusive minimum height.

**Parameter `element`:** The element being observed.

**Returns:** The minimum height in device-independent pixels.

<a id="api-c772fd99fc4c"></a>

### GetMinWidth

```csharp
public static double GetMinWidth(FrameworkElement element)
```

Gets the inclusive minimum width.

**Parameter `element`:** The element being observed.

**Returns:** The minimum width in device-independent pixels.

<a id="api-0acafb160721"></a>

### SetIsEnabled

```csharp
public static void SetIsEnabled(FrameworkElement element, bool value)
```

Enables or disables breakpoint observation on the element.

**Parameter `element`:** The element to observe.

**Parameter `value`:** Whether to enable the trigger.

<a id="api-bb4783d76a8a"></a>

### SetMaxHeight

```csharp
public static void SetMaxHeight(FrameworkElement element, double value)
```

Sets the exclusive maximum height. Positive infinity leaves the upper bound open.

**Parameter `element`:** The element to observe.

**Parameter `value`:** The maximum height in device-independent pixels.

<a id="api-14ee5f06a5c5"></a>

### SetMaxWidth

```csharp
public static void SetMaxWidth(FrameworkElement element, double value)
```

Sets the exclusive maximum width. Positive infinity leaves the upper bound open.

**Parameter `element`:** The element to observe.

**Parameter `value`:** The maximum width in device-independent pixels.

<a id="api-c00adf087fa2"></a>

### SetMinHeight

```csharp
public static void SetMinHeight(FrameworkElement element, double value)
```

Sets the inclusive minimum height.

**Parameter `element`:** The element to observe.

**Parameter `value`:** The minimum height in device-independent pixels.

<a id="api-441b1ede0c2b"></a>

### SetMinWidth

```csharp
public static void SetMinWidth(FrameworkElement element, double value)
```

Sets the inclusive minimum width.

**Parameter `element`:** The element to observe.

**Parameter `value`:** The minimum width in device-independent pixels.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-a600e9fdef76"></a>

### IsActiveProperty

```csharp
public static readonly DependencyProperty IsActiveProperty
```

Identifies the read-only breakpoint state.

<a id="api-c6bce4fef87b"></a>

### IsEnabledProperty

```csharp
public static readonly DependencyProperty IsEnabledProperty
```

Identifies the opt-in attached property.

<a id="api-aea55780fc66"></a>

### MaxHeightProperty

```csharp
public static readonly DependencyProperty MaxHeightProperty
```

Identifies the exclusive maximum height.

<a id="api-d8c541a4a419"></a>

### MaxWidthProperty

```csharp
public static readonly DependencyProperty MaxWidthProperty
```

Identifies the exclusive maximum width.

<a id="api-3714adc47fe9"></a>

### MinHeightProperty

```csharp
public static readonly DependencyProperty MinHeightProperty
```

Identifies the inclusive minimum height.

<a id="api-59be1f9e65a9"></a>

### MinWidthProperty

```csharp
public static readonly DependencyProperty MinWidthProperty
```

Identifies the inclusive minimum width.
