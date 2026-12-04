# KeyboardAccelerators

[C# API](../index.md) / [Fluence.Wpf.Commands](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Commands`

```csharp
public static class KeyboardAccelerators
```

Registers keyboard command gestures in an element's routed input scope.

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Commands/KeyboardAccelerators.cs)

## Methods

<a id="api-0bfc5886f3f6"></a>

### Add

```csharp
public static IDisposable Add(FrameworkElement scope, KeyboardAccelerator accelerator)
```

Registers an accelerator for the scope and its descendants. A handled child gesture takes precedence. An unavailable command leaves the event unhandled for other input handlers or ancestor scopes.

**Parameter `scope`:** The element to receive routed key events.

**Parameter `accelerator`:** The gesture and command to register.

**Returns:** A registration that can be disposed on the scope's dispatcher to remove the accelerator.

## Related types

- [Fluence.Wpf.Commands.KeyboardAccelerator](KeyboardAccelerator.md)
