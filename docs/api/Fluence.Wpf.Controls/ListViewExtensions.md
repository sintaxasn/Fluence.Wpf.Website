# ListViewExtensions

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public static class ListViewExtensions
```

Adds opt-in behaviors to WPF list views.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/ListViewExtensions.cs)

## Methods

<a id="api-331cffe74acc"></a>

### GetItemInvokedCommand

```csharp
public static ICommand? GetItemInvokedCommand(this DependencyObject element)
```

Gets the list view's item invocation command.

**Parameter `element`:** The list view.

**Returns:** The command, or null when invocation is disabled.

<a id="api-f2935a707259"></a>

### SetItemInvokedCommand

```csharp
public static void SetItemInvokedCommand(this DependencyObject element, ICommand? value)
```

Sets the list view's item invocation command.

**Parameter `element`:** The list view.

**Parameter `value`:** The command, or null to disable invocation.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-c9ec9906d0c3"></a>

### ItemInvokedCommandProperty

```csharp
public static readonly DependencyProperty ItemInvokedCommandProperty
```

Identifies the command invoked with an item after a primary click or when Enter is pressed on its row.
