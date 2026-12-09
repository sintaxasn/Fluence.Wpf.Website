# TokenizingTextBox

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public class TokenizingTextBox : Control
```

Edits pending text and displays accepted values as removable tokens.

**Base type:** [`Control`](https://learn.microsoft.com/dotnet/api/system.windows.controls.control) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/TokenizingTextBox.cs)

## Constructors

<a id="api-1e66271a55cf"></a>

### TokenizingTextBox

```csharp
public TokenizingTextBox()
```

Creates an editor with its own observable token collection.

## Properties

<a id="api-e8bb00507ea9"></a>

### PlaceholderText

```csharp
public string PlaceholderText { get; set; }
```

Gets or sets the hint shown in the empty input.

<a id="api-2bd826816ad0"></a>

### RemoveTokenCommand

```csharp
public static RoutedUICommand RemoveTokenCommand { get; }
```

Gets the command that removes a token specified by its text or by a realized chip button.

<a id="api-c8bd5060b8cc"></a>

### SuggestionItemsSource

```csharp
public IEnumerable? SuggestionItemsSource { get; set; }
```

Gets or sets the suggestions shown by the editor.

<a id="api-90207de25fc9"></a>

### SuggestionTextMemberPath

```csharp
public string SuggestionTextMemberPath { get; set; }
```

Gets or sets the property path used to read a suggestion's display and token text.

<a id="api-dd563d9258d6"></a>

### Text

```csharp
public string Text { get; set; }
```

Gets or sets the pending text that has not been accepted as tokens.

<a id="api-6a17f7c1ac64"></a>

### Tokens

```csharp
public IList<string>? Tokens { get; set; }
```

Gets or sets the accepted tokens. Use a mutable observable list to allow editing and show external changes.

<a id="api-4efe8cf0bfce"></a>

### TokenSeparators

```csharp
public string TokenSeparators { get; set; }
```

Gets or sets the characters that commit delimited text. An empty string requires Enter or a suggestion.

## Methods

<a id="api-d2ae26906d76"></a>

### OnApplyTemplate

```csharp
public override void OnApplyTemplate()
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-5dee439a7333"></a>

### OnPreviewKeyDown

```csharp
protected override void OnPreviewKeyDown(KeyEventArgs e)
```

Documentation inherited from the [`Control` API](https://learn.microsoft.com/dotnet/api/system.windows.controls.control).

<a id="api-616f6b54eeb5"></a>

### TryAddToken

```csharp
public bool TryAddToken(string? text)
```

Tries to append a trimmed nonempty token. Duplicate text is compared without case using ordinal rules.

**Parameter `text`:** The proposed token.

**Returns:** Whether a new token was appended.

## Dependency property identifiers

Use these identifiers with WPF property APIs. The matching CLR properties appear above when the control exposes them.

<a id="api-d044e9d54f2f"></a>

### PlaceholderTextProperty

```csharp
public static readonly DependencyProperty PlaceholderTextProperty
```

Identifies the placeholder text dependency property.

<a id="api-29a443053757"></a>

### SuggestionItemsSourceProperty

```csharp
public static readonly DependencyProperty SuggestionItemsSourceProperty
```

Identifies the dependency property for the suggestion collection.

<a id="api-481430684650"></a>

### SuggestionTextMemberPathProperty

```csharp
public static readonly DependencyProperty SuggestionTextMemberPathProperty
```

Identifies the property path used for the display text of a suggestion.

<a id="api-d00ed8bdafd9"></a>

### TextProperty

```csharp
public static readonly DependencyProperty TextProperty
```

Identifies the pending text dependency property.

<a id="api-7847edf258b8"></a>

### TokenSeparatorsProperty

```csharp
public static readonly DependencyProperty TokenSeparatorsProperty
```

Identifies the characters that separate tokens.

<a id="api-c45df6acc42b"></a>

### TokensProperty

```csharp
public static readonly DependencyProperty TokensProperty
```

Identifies the token collection dependency property.
