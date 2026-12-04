# ImageCropper

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class ImageCropper : Control
```

Allows moving and resizing a rectangular crop in the coordinate space of a WPF bitmap.

**Remarks:** Use the arrow keys to move the crop by a source pixel, Shift with an arrow to resize it, Home to select the full image, or Escape to cancel a drag.

**Base type:** [`Control`](https://learn.microsoft.com/dotnet/api/system.windows.controls.control) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/ImageCropper.cs)

## Constructors

<a id="api-75a7878dea84"></a>

### ImageCropper

```csharp
public ImageCropper()
```

Initializes the crop surface.

## Properties

<a id="api-f2c7adb1727d"></a>

### AspectRatio

```csharp
public double AspectRatio { get; set; }
```

Gets or sets the required crop width divided by height. Zero allows an unrestricted aspect ratio.

<a id="api-cfb585138374"></a>

### CropRectangle

```csharp
public Rect CropRectangle { get; set; }
```

Gets or sets the selected rectangle in source pixels. An empty request selects the full bitmap before applying the aspect ratio.

**Remarks:** A request outside the image is clipped to its bounds. If a request has no overlap, the effective rectangle is empty and the template offers a new full-image selection. The same reset is available when stretching clips the entire selection out of view.

<a id="api-88493459fa56"></a>

### Source

```csharp
public BitmapSource? Source { get; set; }
```

Gets or sets the input bitmap.

<a id="api-93da20e70add"></a>

### Stretch

```csharp
public Stretch Stretch { get; set; }
```

Gets or sets how the source is fitted into the display area.

## Methods

<a id="api-09d267810a97"></a>

### BeginInit

```csharp
public override void BeginInit()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-e6bd2110dd4d"></a>

### EndInit

```csharp
public override void EndInit()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-95523749d0b2"></a>

### GetCroppedBitmap

```csharp
public CroppedBitmap? GetCroppedBitmap()
```

Creates a bitmap view of the selected area without copying the full input bitmap.

**Remarks:** Fractional bounds expand outward to include every touched source pixel.

**Returns:** The cropped bitmap or null when there is no nonempty selection.

<a id="api-95017b5f62bb"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-93d0604f5d7d"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-70afc6c20aae"></a>

### OnKeyDown

```csharp
protected override void OnKeyDown(KeyEventArgs e)
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-3731a4f86d04"></a>

### SaveCrop

```csharp
public bool SaveCrop(Stream destination)
```

Encodes the selected area as PNG and leaves the destination stream open.

**Parameter `destination`:** The caller-owned writable output stream.

**Returns:** True if a crop was written, or false for an empty selection.

**Exception `System.ArgumentNullException`:** The destination is null.

**Exception `System.ArgumentException`:** The destination is read-only.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-e092f649a9f7"></a>

### AspectRatioProperty

```csharp
public static readonly DependencyProperty AspectRatioProperty
```

Identifies the [AspectRatio](ImageCropper.md#api-f2c7adb1727d) dependency property.

<a id="api-820a6738f07d"></a>

### CropRectangleProperty

```csharp
public static readonly DependencyProperty CropRectangleProperty
```

Identifies the [CropRectangle](ImageCropper.md#api-cfb585138374) dependency property.

<a id="api-12e2100f7929"></a>

### SourceProperty

```csharp
public static readonly DependencyProperty SourceProperty
```

Identifies the [Source](ImageCropper.md#api-88493459fa56) dependency property.

<a id="api-60b0b42143f8"></a>

### StretchProperty

```csharp
public static readonly DependencyProperty StretchProperty
```

Identifies the [Stretch](ImageCropper.md#api-93da20e70add) dependency property.
