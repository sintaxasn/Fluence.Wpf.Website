# KeyboardAccelerator

[C# API](../index.md) / [Fluence.Wpf.Commands](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Commands`

```csharp
public sealed class KeyboardAccelerator
```

Describes a keyboard gesture, its command, and the value passed to that command.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Commands/KeyboardAccelerator.cs)

## Constructors

<a id="api-e389ad8f11ec"></a>

### KeyboardAccelerator

```csharp
public KeyboardAccelerator(KeyGesture gesture, ICommand command, object? commandParameter = null)
```

Initializes an accelerator with a WPF key gesture and command.

**Parameter `gesture`:** The key and modifier combination.

**Parameter `command`:** The command to execute if available.

**Parameter `commandParameter`:** The value passed to the command.

## Properties

<a id="api-cc3a41f74b45"></a>

### Command

```csharp
public ICommand Command { get; }
```

Gets the command to execute.

<a id="api-fc8fc254d869"></a>

### CommandParameter

```csharp
public object? CommandParameter { get; }
```

Gets the value passed to the command.

<a id="api-ebc80546f9d7"></a>

### DisplayText

```csharp
public string DisplayText { get; }
```

Gets the localized gesture text for display in a menu item's input gesture text.

<a id="api-cd02b5f65a6b"></a>

### Gesture

```csharp
public KeyGesture Gesture { get; }
```

Gets the gesture that invokes the command.
