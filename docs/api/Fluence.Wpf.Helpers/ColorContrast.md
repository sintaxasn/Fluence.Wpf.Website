# ColorContrast

[C# API](../index.md) / [Fluence.Wpf.Helpers](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Helpers`

```csharp
public static class ColorContrast
```

Calculates WCAG contrast between sRGB colors without changing a theme or brush.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Helpers/ColorContrast.cs)

## Methods

<a id="api-568d5d16a867"></a>

### ChooseForeground

```csharp
public static Color ChooseForeground(Color background, Color backing, IEnumerable<Color> candidates, double minimumRatio)
```

Selects the first candidate that meets the minimum ratio, or the earliest candidate with the highest available contrast.

**Parameter `background`:** The background color.

**Parameter `backing`:** The opaque backing color below the background.

**Parameter `candidates`:** A nonempty, finite set of foreground colors in preference order.

**Parameter `minimumRatio`:** The desired contrast, from one to twenty-one.

**Returns:** The selected foreground color.

**Exception `System.ArgumentNullException`:** The candidates argument is null.

**Exception `System.ArgumentException`:** The backing is translucent or there are no candidates.

**Exception `System.ArgumentOutOfRangeException`:** The minimum ratio falls outside the supported range.

<a id="api-bed854e41596"></a>

### GetRatio

```csharp
public static double GetRatio(Color foreground, Color background, Color backing)
```

Gets the contrast ratio after compositing the background over an opaque backing and the foreground over that background.

**Parameter `foreground`:** The foreground color, which can be translucent.

**Parameter `background`:** The background color, which can be translucent.

**Parameter `backing`:** The opaque backing color below both colors.

**Returns:** The contrast ratio, from one to twenty-one.

**Exception `System.ArgumentException`:** The backing is translucent.

<a id="api-471ccbb32aca"></a>

### GetRatio

```csharp
public static double GetRatio(Color foreground, Color background)
```

Gets the contrast ratio of two opaque colors.

**Parameter `foreground`:** The opaque foreground color.

**Parameter `background`:** The opaque background color.

**Returns:** The contrast ratio, from one to twenty-one.

**Exception `System.ArgumentException`:** Either color is translucent.

<a id="api-8e4fbdbd4c0b"></a>

### GetRelativeLuminance

```csharp
public static double GetRelativeLuminance(Color color)
```

Gets the relative luminance of an opaque sRGB color on a scale from zero to one.

**Parameter `color`:** The opaque sRGB color.

**Returns:** The relative luminance.

**Exception `System.ArgumentException`:** The color is translucent.
