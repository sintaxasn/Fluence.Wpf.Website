# Use inputs and data controls

Turn the window from the [Basic walkthrough](../csharp/usage.md) into a form that adds an item name and quantity to a list. The button validates both fields before it adds a row. Use your project namespace in place of `MyApp`.

## Declare the window

Replace the content of your `FluenceWindow` with the form and list. See [InputsAndDataWindow.xaml](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/InputsAndDataWindow.xaml) for the complete sample.

~~~xml
<fluence:StackPanel Width="460" HorizontalAlignment="Center" VerticalAlignment="Center" Spacing="12">
    <fluence:TextBlock Text="Add an item" />
    <fluence:TextBox x:Name="ItemName" PlaceholderText="Item name" />
    <fluence:NumberBox x:Name="Quantity" PlaceholderText="Quantity" Value="1" />
    <fluence:Button Content="Add to list" Click="AddItem_Click" Appearance="Accent"
                    HorizontalAlignment="Left" />
    <fluence:TextBlock x:Name="InputStatus" />
    <fluence:ListView x:Name="ItemsList" Height="140" ItemsSource="{Binding Entries}" />
</fluence:StackPanel>
~~~

## Wire the interaction

Use this code in `MainWindow.xaml.cs` with the namespace from your XAML. You can also open the standalone [InputsAndDataWindow.xaml.cs](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/InputsAndDataWindow.xaml.cs).

~~~csharp
using System;
using System.Collections.ObjectModel;
using System.Globalization;
using System.Windows;
using Fluence.Wpf.Controls;
namespace MyApp
{
    public partial class MainWindow : FluenceWindow
    {
        public ObservableCollection<string> Entries { get; } = new ObservableCollection<string>();

        public MainWindow()
        {
            InitializeComponent();
            DataContext = this;
        }

        private void AddItem_Click(object sender, RoutedEventArgs e)
        {
            AddItem();
        }

        private void AddItem()
        {
            if (string.IsNullOrWhiteSpace(ItemName.Text) || double.IsNaN(Quantity.Value) ||
                Quantity.Value <= 0 || Math.Abs(Quantity.Value - Math.Round(Quantity.Value, MidpointRounding.AwayFromZero)) > 0.000001)
            {
                InputStatus.Text = "Enter a name and a positive whole quantity.";
                return;
            }

            Entries.Add(ItemName.Text.Trim() + " - " + Quantity.Value.ToString("0", CultureInfo.CurrentCulture) + " items");
            InputStatus.Text = "Added " + ItemName.Text.Trim();
            ItemName.Text = string.Empty;
        }

    }
}
~~~

`fluence:StackPanel` leaves 12 device-independent pixels between fields. The constructor sets `DataContext` to the window, so `ItemsSource="{Binding Entries}"` binds to its `ObservableCollection<string>`. WPF updates the list when that collection changes.

Try **Add to list** with a blank name or an invalid quantity. It asks for a name and a positive whole number. When both are valid, it adds a formatted row and clears the name field.

## See the result

![Use inputs and data controls in light mode](../screenshots/tutorials/inputs-and-data-light.png)

![Use inputs and data controls in dark mode](../screenshots/tutorials/inputs-and-data-dark.png)

See the [control catalog](../controls.md) for other inputs and the [Data gallery page](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf.Demo/Pages/GalleryDataPage.xaml) for more collection examples. For a table that people sort, group, filter, or edit, use a [DataGrid](../controls/data-grid.md).
