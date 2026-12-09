# RangeSelector

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class RangeSelector : Control
```

A slider with two independently adjustable endpoints.

**Base type:** [`Control`](https://learn.microsoft.com/dotnet/api/system.windows.controls.control) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/RangeSelector.cs)

## Constructors

<a id="api-fd842d14425a"></a>

### RangeSelector

```csharp
public RangeSelector()
```

Creates a new `RangeSelector` instance.

## Properties

<a id="api-faebfda10dcc"></a>

### LowerValue

```csharp
public double LowerValue { get; set; }
```

Gets or sets the selected interval's lower endpoint. The value is clamped between the minimum and upper endpoint.

<a id="api-fbc9da45fc93"></a>

### Maximum

```csharp
public double Maximum { get; set; }
```

Gets or sets the inclusive maximum.

<a id="api-bb863dea39e0"></a>

### Minimum

```csharp
public double Minimum { get; set; }
```

Gets or sets the inclusive minimum. The maximum cannot be lower than this value.

<a id="api-202cba8e9275"></a>

### Orientation

```csharp
public Orientation Orientation { get; set; }
```

Gets or sets the direction of the range selector. Vertical values increase from bottom to top.

<a id="api-b2130461d483"></a>

### StepFrequency

```csharp
public double StepFrequency { get; set; }
```

Gets or sets the positive interval between user-selectable values. Assigning endpoint properties does not snap them.

<a id="api-1c5917964a7c"></a>

### UpperValue

```csharp
public double UpperValue { get; set; }
```

Gets or sets the selected interval's upper endpoint. The value is clamped between the lower endpoint and maximum.

## Methods

<a id="api-44cd949e8f5e"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-51ba0e08e106"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-ac8bf9249667"></a>

### LowerValueProperty

```csharp
public static readonly DependencyProperty LowerValueProperty
```

Identifies the [LowerValue](RangeSelector.md#api-faebfda10dcc) dependency property.

<a id="api-98d86cd9bef9"></a>

### MaximumProperty

```csharp
public static readonly DependencyProperty MaximumProperty
```

Identifies the [Maximum](RangeSelector.md#api-fbc9da45fc93) dependency property.

<a id="api-e33875dec1dc"></a>

### MinimumProperty

```csharp
public static readonly DependencyProperty MinimumProperty
```

Identifies the [Minimum](RangeSelector.md#api-bb863dea39e0) dependency property.

<a id="api-5c94fc2c9f89"></a>

### OrientationProperty

```csharp
public static readonly DependencyProperty OrientationProperty
```

Identifies the [Orientation](RangeSelector.md#api-202cba8e9275) dependency property.

<a id="api-f6b0be047306"></a>

### StepFrequencyProperty

```csharp
public static readonly DependencyProperty StepFrequencyProperty
```

Identifies the [StepFrequency](RangeSelector.md#api-b2130461d483) dependency property.

<a id="api-fcb6b6ffa557"></a>

### UpperValueProperty

```csharp
public static readonly DependencyProperty UpperValueProperty
```

Identifies the [UpperValue](RangeSelector.md#api-1c5917964a7c) dependency property.
