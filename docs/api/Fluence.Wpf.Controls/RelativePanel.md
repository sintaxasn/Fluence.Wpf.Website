# RelativePanel

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class RelativePanel : Panel
```

Positions children using panel edges, centers, and relationships with siblings.

**Remarks:** Sibling targets are element references. In XAML, supply them with an ElementName binding. Panel-edge constraints take precedence over sibling alignment, followed by adjacency. Centering applies when neither edge is constrained. Two opposing edges determine the child's slot. If the trailing edge is before the leading edge, the slot has zero length. An unconstrained measure uses the minimum panel size that fits the children's measured lengths and satisfiable relationships. Unconstrained children start at the logical leading corner. Horizontal relationships mirror through WPF's normal right-to-left layout. Cycles and references outside the panel are invalid.

**Base type:** [`Panel`](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/RelativePanel.cs)

## Constructors

<a id="api-890c54624f3f"></a>

### RelativePanel

```csharp
public RelativePanel()
```

Creates a new `RelativePanel` instance.

## Methods

<a id="api-709a4a6f3a10"></a>

### ArrangeOverride

```csharp
protected override Size ArrangeOverride(Size finalSize)
```

Documentation inherited from the [`Panel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel).

<a id="api-0ba772a76b92"></a>

### GetAbove

```csharp
public static UIElement? GetAbove(UIElement element)
```

Gets the sibling below the child.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-d94f61c8bdaa"></a>

### GetAlignBottomWith

```csharp
public static UIElement? GetAlignBottomWith(UIElement element)
```

Gets the sibling whose bottom aligns with the bottom of the child.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-3391acf54db3"></a>

### GetAlignBottomWithPanel

```csharp
public static bool GetAlignBottomWithPanel(UIElement element)
```

Gets whether this constraint applies. Aligns the bottom of the child with the bottom of the panel.

**Parameter `element`:** The constrained child.

**Returns:** Whether the constraint is enabled.

<a id="api-0c2a2e6f843e"></a>

### GetAlignHorizontalCenterWith

```csharp
public static UIElement? GetAlignHorizontalCenterWith(UIElement element)
```

Gets the sibling whose horizontal center aligns with the child’s horizontal center.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-38e993c3fe43"></a>

### GetAlignHorizontalCenterWithPanel

```csharp
public static bool GetAlignHorizontalCenterWithPanel(UIElement element)
```

Gets whether this constraint applies. Centers the child horizontally in the panel.

**Parameter `element`:** The constrained child.

**Returns:** Whether the constraint is enabled.

<a id="api-55f7a278017c"></a>

### GetAlignLeftWith

```csharp
public static UIElement? GetAlignLeftWith(UIElement element)
```

Gets the sibling whose leading edge aligns with the child’s leading edge.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-febd20454463"></a>

### GetAlignLeftWithPanel

```csharp
public static bool GetAlignLeftWithPanel(UIElement element)
```

Gets whether this constraint applies. Aligns the leading edge of the child with the panel’s leading edge.

**Parameter `element`:** The constrained child.

**Returns:** Whether the constraint is enabled.

<a id="api-b4e0b17b1378"></a>

### GetAlignRightWith

```csharp
public static UIElement? GetAlignRightWith(UIElement element)
```

Gets the sibling whose trailing edge aligns with the child’s trailing edge.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-a5429fbab474"></a>

### GetAlignRightWithPanel

```csharp
public static bool GetAlignRightWithPanel(UIElement element)
```

Gets whether this constraint applies. Aligns the trailing edge of the child with the panel’s trailing edge.

**Parameter `element`:** The constrained child.

**Returns:** Whether the constraint is enabled.

<a id="api-43f0b03d6e25"></a>

### GetAlignTopWith

```csharp
public static UIElement? GetAlignTopWith(UIElement element)
```

Gets the sibling whose top aligns with the top of the child.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-1a6f082c4749"></a>

### GetAlignTopWithPanel

```csharp
public static bool GetAlignTopWithPanel(UIElement element)
```

Gets whether this constraint applies. Aligns the top of the child with the top of the panel.

**Parameter `element`:** The constrained child.

**Returns:** Whether the constraint is enabled.

<a id="api-dbb0cc26e636"></a>

### GetAlignVerticalCenterWith

```csharp
public static UIElement? GetAlignVerticalCenterWith(UIElement element)
```

Gets the sibling whose vertical center aligns with the child’s vertical center.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-ee48202d06ac"></a>

### GetAlignVerticalCenterWithPanel

```csharp
public static bool GetAlignVerticalCenterWithPanel(UIElement element)
```

Gets whether this constraint applies. Centers the child vertically in the panel.

**Parameter `element`:** The constrained child.

**Returns:** Whether the constraint is enabled.

<a id="api-45abad75ca6a"></a>

### GetBelow

```csharp
public static UIElement? GetBelow(UIElement element)
```

Gets the sibling above the child.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-b3ff97b13e85"></a>

### GetLeftOf

```csharp
public static UIElement? GetLeftOf(UIElement element)
```

Gets the sibling on the trailing side of the child.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-97ad69513fdd"></a>

### GetRightOf

```csharp
public static UIElement? GetRightOf(UIElement element)
```

Gets the sibling on the leading side of the child.

**Parameter `element`:** The constrained child.

**Returns:** The sibling, or null when there is no target.

<a id="api-c7e2b75216bc"></a>

### MeasureOverride

```csharp
protected override Size MeasureOverride(Size availableSize)
```

Documentation inherited from the [`Panel` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.panel).

<a id="api-b9c3ef4c867a"></a>

### SetAbove

```csharp
public static void SetAbove(UIElement element, UIElement? value)
```

Sets the sibling below the child.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-fda34af86396"></a>

### SetAlignBottomWith

```csharp
public static void SetAlignBottomWith(UIElement element, UIElement? value)
```

Sets the sibling whose bottom aligns with the bottom of the child.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-443fe91975c5"></a>

### SetAlignBottomWithPanel

```csharp
public static void SetAlignBottomWithPanel(UIElement element, bool value)
```

Enables or disables this constraint. Aligns the bottom of the child with the bottom of the panel.

**Parameter `element`:** The constrained child.

**Parameter `value`:** Whether the constraint is enabled.

<a id="api-74e66521dbb1"></a>

### SetAlignHorizontalCenterWith

```csharp
public static void SetAlignHorizontalCenterWith(UIElement element, UIElement? value)
```

Sets the sibling whose horizontal center aligns with the child’s horizontal center.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-c4e316081a4b"></a>

### SetAlignHorizontalCenterWithPanel

```csharp
public static void SetAlignHorizontalCenterWithPanel(UIElement element, bool value)
```

Enables or disables this constraint. Centers the child horizontally in the panel.

**Parameter `element`:** The constrained child.

**Parameter `value`:** Whether the constraint is enabled.

<a id="api-dd81b212f2a1"></a>

### SetAlignLeftWith

```csharp
public static void SetAlignLeftWith(UIElement element, UIElement? value)
```

Sets the sibling whose leading edge aligns with the child’s leading edge.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-f768fdf24784"></a>

### SetAlignLeftWithPanel

```csharp
public static void SetAlignLeftWithPanel(UIElement element, bool value)
```

Enables or disables this constraint. Aligns the leading edge of the child with the panel’s leading edge.

**Parameter `element`:** The constrained child.

**Parameter `value`:** Whether the constraint is enabled.

<a id="api-138523cfe580"></a>

### SetAlignRightWith

```csharp
public static void SetAlignRightWith(UIElement element, UIElement? value)
```

Sets the sibling whose trailing edge aligns with the child’s trailing edge.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-602ff8060cdd"></a>

### SetAlignRightWithPanel

```csharp
public static void SetAlignRightWithPanel(UIElement element, bool value)
```

Enables or disables this constraint. Aligns the trailing edge of the child with the panel’s trailing edge.

**Parameter `element`:** The constrained child.

**Parameter `value`:** Whether the constraint is enabled.

<a id="api-365716409651"></a>

### SetAlignTopWith

```csharp
public static void SetAlignTopWith(UIElement element, UIElement? value)
```

Sets the sibling whose top aligns with the top of the child.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-a6352f05879f"></a>

### SetAlignTopWithPanel

```csharp
public static void SetAlignTopWithPanel(UIElement element, bool value)
```

Enables or disables this constraint. Aligns the top of the child with the top of the panel.

**Parameter `element`:** The constrained child.

**Parameter `value`:** Whether the constraint is enabled.

<a id="api-44f62c0ec715"></a>

### SetAlignVerticalCenterWith

```csharp
public static void SetAlignVerticalCenterWith(UIElement element, UIElement? value)
```

Sets the sibling whose vertical center aligns with the child’s vertical center.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-a0e3206e3182"></a>

### SetAlignVerticalCenterWithPanel

```csharp
public static void SetAlignVerticalCenterWithPanel(UIElement element, bool value)
```

Enables or disables this constraint. Centers the child vertically in the panel.

**Parameter `element`:** The constrained child.

**Parameter `value`:** Whether the constraint is enabled.

<a id="api-94e600c53d46"></a>

### SetBelow

```csharp
public static void SetBelow(UIElement element, UIElement? value)
```

Sets the sibling above the child.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-51e999028903"></a>

### SetLeftOf

```csharp
public static void SetLeftOf(UIElement element, UIElement? value)
```

Sets the sibling on the trailing side of the child.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

<a id="api-64a6b261f806"></a>

### SetRightOf

```csharp
public static void SetRightOf(UIElement element, UIElement? value)
```

Sets the sibling on the leading side of the child.

**Parameter `element`:** The constrained child.

**Parameter `value`:** A sibling in the same panel, or null to clear the constraint.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-bf0012df7d5e"></a>

### AboveProperty

```csharp
public static readonly DependencyProperty AboveProperty
```

Identifies the Above attached property.

<a id="api-86d85331e4dd"></a>

### AlignBottomWithPanelProperty

```csharp
public static readonly DependencyProperty AlignBottomWithPanelProperty
```

Identifies the AlignBottomWithPanel attached property.

<a id="api-627909121abe"></a>

### AlignBottomWithProperty

```csharp
public static readonly DependencyProperty AlignBottomWithProperty
```

Identifies the AlignBottomWith attached property.

<a id="api-72720c442c02"></a>

### AlignHorizontalCenterWithPanelProperty

```csharp
public static readonly DependencyProperty AlignHorizontalCenterWithPanelProperty
```

Identifies the AlignHorizontalCenterWithPanel attached property.

<a id="api-f8ada68c5451"></a>

### AlignHorizontalCenterWithProperty

```csharp
public static readonly DependencyProperty AlignHorizontalCenterWithProperty
```

Identifies the AlignHorizontalCenterWith attached property.

<a id="api-3ae4078542c2"></a>

### AlignLeftWithPanelProperty

```csharp
public static readonly DependencyProperty AlignLeftWithPanelProperty
```

Identifies the AlignLeftWithPanel attached property.

<a id="api-dfa6d6c489de"></a>

### AlignLeftWithProperty

```csharp
public static readonly DependencyProperty AlignLeftWithProperty
```

Identifies the AlignLeftWith attached property.

<a id="api-ed7f2d059bc3"></a>

### AlignRightWithPanelProperty

```csharp
public static readonly DependencyProperty AlignRightWithPanelProperty
```

Identifies the AlignRightWithPanel attached property.

<a id="api-7dbbc47a8309"></a>

### AlignRightWithProperty

```csharp
public static readonly DependencyProperty AlignRightWithProperty
```

Identifies the AlignRightWith attached property.

<a id="api-19ff851c13df"></a>

### AlignTopWithPanelProperty

```csharp
public static readonly DependencyProperty AlignTopWithPanelProperty
```

Identifies the AlignTopWithPanel attached property.

<a id="api-3de01d80c0eb"></a>

### AlignTopWithProperty

```csharp
public static readonly DependencyProperty AlignTopWithProperty
```

Identifies the AlignTopWith attached property.

<a id="api-e126b8cfc575"></a>

### AlignVerticalCenterWithPanelProperty

```csharp
public static readonly DependencyProperty AlignVerticalCenterWithPanelProperty
```

Identifies the AlignVerticalCenterWithPanel attached property.

<a id="api-aae83759b7cd"></a>

### AlignVerticalCenterWithProperty

```csharp
public static readonly DependencyProperty AlignVerticalCenterWithProperty
```

Identifies the AlignVerticalCenterWith attached property.

<a id="api-f687edd1bad5"></a>

### BelowProperty

```csharp
public static readonly DependencyProperty BelowProperty
```

Identifies the Below attached property.

<a id="api-46013db80f37"></a>

### LeftOfProperty

```csharp
public static readonly DependencyProperty LeftOfProperty
```

Identifies the LeftOf attached property.

<a id="api-4d5dd01b4b8c"></a>

### RightOfProperty

```csharp
public static readonly DependencyProperty RightOfProperty
```

Identifies the RightOf attached property.
