# TextBoxExtensions

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public static class TextBoxExtensions
```

Adds opt-in editing behavior to WPF text boxes.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/TextBoxExtensions.cs)

## Methods

<a id="api-655d6a5bd7b2"></a>

### GetAutoSelectOnFocus

```csharp
public static bool GetAutoSelectOnFocus(this DependencyObject element)
```

Gets whether the editor selects all text on entry.

**Parameter `element`:** The text box.

**Returns:** Whether automatic selection is enabled.

<a id="api-ad66253381aa"></a>

### SetAutoSelectOnFocus

```csharp
public static void SetAutoSelectOnFocus(this DependencyObject element, bool value)
```

Sets whether the editor selects all text on entry.

**Parameter `element`:** The text box.

**Parameter `value`:** Whether automatic selection is enabled.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-2abf3587e247"></a>

### AutoSelectOnFocusProperty

```csharp
public static readonly DependencyProperty AutoSelectOnFocusProperty
```

Identifies the attached property that selects text when an editor first receives focus.
