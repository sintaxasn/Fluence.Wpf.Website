# Add navigation and tabs

Give the window from the [Basic walkthrough](../csharp/usage.md) two destinations in `NavigationView`. Use a `TabView` for work inside the selected destination. Replace `MyApp` with your project namespace.

## Declare the window

Replace the window contents with the navigation items and tab panel. For the complete layout, see [NavigationAndTabsWindow.xaml](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/NavigationAndTabsWindow.xaml).

~~~xml
<Grid Margin="32">
    <fluence:NavigationView x:Name="Navigation" IsPaneOpen="True"
                            SelectionChanged="Navigation_SelectionChanged">
        <fluence:NavigationView.Items>
            <fluence:NavigationViewItem Content="Home" />
            <fluence:NavigationViewItem Content="Settings" />
        </fluence:NavigationView.Items>
        <fluence:NavigationView.Content>
            <fluence:StackPanel Margin="24" Spacing="16">
                <fluence:TextBlock x:Name="DestinationText" Text="Home" />
                <fluence:TabView x:Name="Tabs" Height="230" IsAddTabButtonVisible="True"
                                 AddTabButtonClick="Tabs_AddTabButtonClick"
                                 TabCloseRequested="Tabs_TabCloseRequested">
                    <fluence:TabViewItem Header="Overview" Content="Overview content" />
                    <fluence:TabViewItem Header="Notes" Content="Notes content" />
                </fluence:TabView>
            </fluence:StackPanel>
        </fluence:NavigationView.Content>
    </fluence:NavigationView>
</Grid>
~~~

## Wire the interaction

Replace `MainWindow.xaml.cs` and use the same namespace as your XAML. The handlers also appear in [NavigationAndTabsWindow.xaml.cs](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/NavigationAndTabsWindow.xaml.cs).

~~~csharp
using System.Globalization;
using System.Windows;
using System.Windows.Controls;
using Fluence.Wpf;
using Fluence.Wpf.Controls;
namespace MyApp
{
    public partial class MainWindow : FluenceWindow
    {
        private int _nextTabNumber = 1;

        public MainWindow()
        {
            InitializeComponent();
            Navigation.SelectedIndex = 0;
        }

        private void Navigation_SelectionChanged(object sender, SelectionChangedEventArgs e)
        {
            if (Navigation.SelectedItem is NavigationViewItem item)
            {
                DestinationText.Text = item.Content?.ToString() ?? string.Empty;
            }
        }

        private void Tabs_AddTabButtonClick(object sender, RoutedEventArgs e)
        {
            TabViewItem tab = new TabViewItem()
            {
                Header = "New " + _nextTabNumber.ToString(CultureInfo.CurrentCulture),
                Content = "Content for new tab " + _nextTabNumber.ToString(CultureInfo.CurrentCulture),
            };
            _nextTabNumber++;
            _ = Tabs.Items.Add(tab);
            Tabs.SelectedItem = tab;
        }

        private void Tabs_TabCloseRequested(object sender, TabViewTabCloseRequestedEventArgs e)
        {
            Tabs.Items.Remove(e.Item);
        }
    }
}
~~~

Put destinations in `NavigationView.Items` and put the content panel in `NavigationView.Content`. A bare child becomes another selectable item. The `fluence:StackPanel` spaces the destination label and tabs.

`Navigation_SelectionChanged` updates `DestinationText` when you switch destinations. The add button creates and selects a `TabViewItem` in `Tabs.Items`. `TabCloseRequested` removes the tab when you select its close button. The destination label changes in place. Add a navigation history in your app if you need one.

## See the result

![Add navigation and tabs in light mode](../screenshots/tutorials/navigation-and-tabs-light.png)

![Add navigation and tabs in dark mode](../screenshots/tutorials/navigation-and-tabs-dark.png)

See [NavigationView](../controls/navigation-view.md), [TabView](../controls/tab-view.md), and the [gallery shell](https://github.com/sintaxasn/Fluence.Wpf/blob/main/Fluence.Wpf.Demo/MainWindow.xaml) for a larger navigation example.
