# CommandBarItemCollection

[C# API](../index.md) / [Fluence.Wpf.Controls](index.md)

- **Assembly:** `Fluence.Wpf`
- **Namespace:** `Fluence.Wpf.Controls`

```csharp
public sealed class CommandBarItemCollection : FreezableCollection<CommandBarItem>
```

A collection of command bar items that inherits the data context of its owning command bar.

**Remarks:** Declare a collection inline in [PrimaryItemsSource](CommandBar.md#api-bb6dd8467c0a) or [SecondaryItemsSource](CommandBar.md#api-adea4d19906e) to bind its items to the bar's data context.

**Base type:** [`FreezableCollection<CommandBarItem>`](https://learn.microsoft.com/dotnet/api/system.windows.freezablecollection-1) (including inherited WPF and .NET members)

[C# source](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf/Controls/CommandBarItemCollection.cs)

## Constructors

<a id="api-8f4fe630454b"></a>

### CommandBarItemCollection

```csharp
public CommandBarItemCollection()
```

Creates a new `CommandBarItemCollection` instance.

## Methods

<a id="api-d85515fa95b9"></a>

### CreateInstanceCore

```csharp
protected override Freezable CreateInstanceCore()
```

Documentation inherited from the [`FreezableCollection<CommandBarItem>` API](https://learn.microsoft.com/dotnet/api/system.windows.freezablecollection-1).

## Related types

- [Fluence.Wpf.Controls.CommandBarItem](CommandBarItem.md)
