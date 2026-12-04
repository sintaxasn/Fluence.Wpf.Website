# RichTextEditor

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class RichTextEditor : Control
```

Hosts a WPF rich text document and a toolbar for selection formatting.

**Base type:** [`Control`](https://learn.microsoft.com/dotnet/api/system.windows.controls.control) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/RichTextEditor.cs)

## Constructors

<a id="api-3cac9e7a68b0"></a>

### RichTextEditor

```csharp
public RichTextEditor()
```

Creates a new `RichTextEditor` instance.

## Properties

<a id="api-04e4fd5d48e9"></a>

### Document

```csharp
public FlowDocument? Document { get; set; }
```

Gets or sets the document used by the editor. A null value uses this editor's own empty document.

**Remarks:** WPF requires each document to belong to one rich text editor at a time. Supply a different document to each editor instance. Replacing the document replaces the editor's undo history.

<a id="api-c84ed2cce366"></a>

### IsBold

```csharp
public bool? IsBold { get; }
```

Gets whether the selection is bold, or null for mixed formatting.

<a id="api-40d4c718ab81"></a>

### IsCentered

```csharp
public bool? IsCentered { get; }
```

Gets whether the paragraphs in the selection are centered, or null for mixed alignment.

<a id="api-9b25983e73d5"></a>

### IsItalic

```csharp
public bool? IsItalic { get; }
```

Gets whether the selection is italic, or null for mixed formatting.

<a id="api-e8f3e3d616ae"></a>

### IsReadOnly

```csharp
public bool IsReadOnly { get; set; }
```

Gets or sets whether the document can be modified.

<a id="api-82b01dc560ee"></a>

### IsUnderlined

```csharp
public bool? IsUnderlined { get; }
```

Gets whether the selection is underlined, or null for mixed formatting.

## Methods

<a id="api-dfc0388525fb"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-7901a4683ed7"></a>

### DocumentProperty

```csharp
public static readonly DependencyProperty DocumentProperty
```

Identifies the document dependency property.

<a id="api-685800dee5ac"></a>

### IsBoldProperty

```csharp
public static readonly DependencyProperty IsBoldProperty
```

Identifies the bold selection state.

<a id="api-66a9e9f1b20f"></a>

### IsCenteredProperty

```csharp
public static readonly DependencyProperty IsCenteredProperty
```

Identifies the centered paragraph selection state.

<a id="api-3e204e18f23d"></a>

### IsItalicProperty

```csharp
public static readonly DependencyProperty IsItalicProperty
```

Identifies the italic selection state.

<a id="api-9628e63dd024"></a>

### IsReadOnlyProperty

```csharp
public static readonly DependencyProperty IsReadOnlyProperty
```

Identifies the read-only editing mode dependency property.

<a id="api-7a284f4dd321"></a>

### IsUnderlinedProperty

```csharp
public static readonly DependencyProperty IsUnderlinedProperty
```

Identifies the underline selection state.
