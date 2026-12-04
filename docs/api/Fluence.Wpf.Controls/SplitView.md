# SplitView

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class SplitView : ContentControl
```

Presents primary content alongside an inline or overlay pane.

**Base type:** [`ContentControl`](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/SplitView.cs)

## Constructors

<a id="api-4fc8e90b8ff4"></a>

### SplitView

```csharp
public SplitView()
```

Initializes a control with inline and overlay pane modes.

## Properties

<a id="api-075609b7818b"></a>

### CompactPaneLength

```csharp
public double CompactPaneLength { get; set; }
```

Gets or sets the closed pane width in a compact mode.

<a id="api-d263a44264a4"></a>

### ContentMargin

```csharp
public Thickness ContentMargin { get; }
```

Gets the space reserved for the pane by the content.

<a id="api-848b908a14ec"></a>

### DisplayMode

```csharp
public SplitViewDisplayMode DisplayMode { get; set; }
```

Gets or sets whether the pane overlays content or participates in layout.

<a id="api-1fe390c5f5d6"></a>

### IsDismissOverlayVisible

```csharp
public bool IsDismissOverlayVisible { get; }
```

Gets whether the pane can be dismissed by clicking the overlay.

<a id="api-57ccf3572b36"></a>

### IsPaneOpen

```csharp
public bool IsPaneOpen { get; set; }
```

Gets or sets whether the pane is open.

<a id="api-6c72b5cb1f5e"></a>

### OpenPaneLength

```csharp
public double OpenPaneLength { get; set; }
```

Gets or sets the open pane width in device-independent pixels.

<a id="api-2995f5a27dfc"></a>

### Pane

```csharp
public object? Pane { get; set; }
```

Gets or sets the content of the pane.

<a id="api-c1de9201f5a9"></a>

### PaneBackground

```csharp
public Brush? PaneBackground { get; set; }
```

Gets or sets the brush behind the pane.

<a id="api-62025e91e4c0"></a>

### PanePlacement

```csharp
public SplitViewPanePlacement PanePlacement { get; set; }
```

Gets or sets which side of the content hosts the pane.

<a id="api-e3b653615195"></a>

### PaneTemplate

```csharp
public DataTemplate? PaneTemplate { get; set; }
```

Gets or sets the template for pane content.

<a id="api-73057c703c70"></a>

### PaneWidth

```csharp
public double PaneWidth { get; }
```

Gets the effective width of the pane.

## Methods

<a id="api-1f8232b6ef27"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-1a55e6d1f08a"></a>

### OnCreateAutomationPeer

```csharp
protected override AutomationPeer OnCreateAutomationPeer()
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-b3e897e729f6"></a>

### OnKeyDown

```csharp
protected override void OnKeyDown(KeyEventArgs e)
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

<a id="api-7b20cbe29c07"></a>

### OnRenderSizeChanged

```csharp
protected override void OnRenderSizeChanged(SizeChangedInfo sizeInfo)
```

Documentation inherited from the [`ContentControl` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.contentcontrol).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-26676b1a4ff2"></a>

### CompactPaneLengthProperty

```csharp
public static readonly DependencyProperty CompactPaneLengthProperty
```

Identifies the [CompactPaneLength](SplitView.md#api-075609b7818b) dependency property.

<a id="api-ef7e77f40eeb"></a>

### ContentMarginProperty

```csharp
public static readonly DependencyProperty ContentMarginProperty
```

Identifies the [ContentMargin](SplitView.md#api-d263a44264a4) dependency property.

<a id="api-33f8c6338b23"></a>

### DisplayModeProperty

```csharp
public static readonly DependencyProperty DisplayModeProperty
```

Identifies the [DisplayMode](SplitView.md#api-848b908a14ec) dependency property.

<a id="api-68014aeaf424"></a>

### IsDismissOverlayVisibleProperty

```csharp
public static readonly DependencyProperty IsDismissOverlayVisibleProperty
```

Identifies the [IsDismissOverlayVisible](SplitView.md#api-1fe390c5f5d6) dependency property.

<a id="api-4352fda942b9"></a>

### IsPaneOpenProperty

```csharp
public static readonly DependencyProperty IsPaneOpenProperty
```

Identifies the [IsPaneOpen](SplitView.md#api-57ccf3572b36) dependency property.

<a id="api-2d4fdaa6f402"></a>

### OpenPaneLengthProperty

```csharp
public static readonly DependencyProperty OpenPaneLengthProperty
```

Identifies the [OpenPaneLength](SplitView.md#api-6c72b5cb1f5e) dependency property.

<a id="api-981a6d98df68"></a>

### PaneBackgroundProperty

```csharp
public static readonly DependencyProperty PaneBackgroundProperty
```

Identifies the [PaneBackground](SplitView.md#api-c1de9201f5a9) dependency property.

<a id="api-210edde38d5b"></a>

### PanePlacementProperty

```csharp
public static readonly DependencyProperty PanePlacementProperty
```

Identifies the [PanePlacement](SplitView.md#api-62025e91e4c0) dependency property.

<a id="api-380fe6589e16"></a>

### PaneProperty

```csharp
public static readonly DependencyProperty PaneProperty
```

Identifies the [Pane](SplitView.md#api-2995f5a27dfc) dependency property.

<a id="api-3896370d52e9"></a>

### PaneTemplateProperty

```csharp
public static readonly DependencyProperty PaneTemplateProperty
```

Identifies the [PaneTemplate](SplitView.md#api-e3b653615195) dependency property.

<a id="api-d07e19a70dc7"></a>

### PaneWidthProperty

```csharp
public static readonly DependencyProperty PaneWidthProperty
```

Identifies the [PaneWidth](SplitView.md#api-73057c703c70) dependency property.

## Related types

- [Fluence.Wpf.SplitViewDisplayMode](../Fluence.Wpf/SplitViewDisplayMode.md)
- [Fluence.Wpf.SplitViewPanePlacement](../Fluence.Wpf/SplitViewPanePlacement.md)
