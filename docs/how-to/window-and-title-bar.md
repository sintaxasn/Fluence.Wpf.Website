# Configure a window and title bar

Add a Back button, pane toggle, and search box to the title bar of the window from the [Basic walkthrough](../csharp/usage.md). Use your project namespace in place of `MyApp`.

## Declare the window

Set `ExtendsContentIntoTitleBar="True"` on your window. Replace its content with the title bar and document panel below. See the [standalone sample](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/WindowAndTitleBarWindow.xaml) for the full window.

~~~xml
<fluence:FluenceWindow.TitleBar>
    <fluence:TitleBar x:Name="ShellTitleBar" Title="Documents"
                      IsBackButtonVisible="True"
                      IsPaneToggleButtonVisible="True">
        <fluence:TitleBar.CustomContent>
            <fluence:TextBox x:Name="TitleSearch" Width="160" PlaceholderText="Search documents"
                             WindowChrome.IsHitTestVisibleInChrome="True" />
        </fluence:TitleBar.CustomContent>
    </fluence:TitleBar>
</fluence:FluenceWindow.TitleBar>
<fluence:StackPanel Width="460" HorizontalAlignment="Center" VerticalAlignment="Center" Spacing="16">
    <fluence:TextBlock Text="Use the back and pane buttons, then search in the title bar."
                       TextWrapping="Wrap" />
    <fluence:TextBlock x:Name="DocumentsPane" Text="Documents: Project notes, Roadmap, Release plan" />
    <fluence:Button Content="Search documents" Appearance="Accent"
                    Click="OpenDocument_Click" HorizontalAlignment="Left" />
    <fluence:TextBlock x:Name="DocumentStatus" Text="Document list" />
</fluence:StackPanel>
~~~

## Wire the interaction

Put the handlers into `MainWindow.xaml.cs` with the namespace from your XAML. The standalone sample uses [WindowAndTitleBarWindow.xaml.cs](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/WindowAndTitleBarWindow.xaml.cs).

~~~csharp
using System.Windows;
using Fluence.Wpf.Controls;
namespace MyApp
{
    public partial class MainWindow : FluenceWindow
    {
        public MainWindow()
        {
            InitializeComponent();
            ShellTitleBar.BackRequested += (sender, args) =>
            {
                DocumentsPane.Visibility = Visibility.Visible;
                DocumentStatus.Text = "Document list";
            };
            ShellTitleBar.PaneToggleRequested += (sender, args) =>
                DocumentsPane.Visibility = DocumentsPane.Visibility is Visibility.Visible
                    ? Visibility.Collapsed
                    : Visibility.Visible;
        }

        private void OpenDocument_Click(object sender, RoutedEventArgs e)
        {
            string query = TitleSearch.Text.Trim();
            DocumentStatus.Text = string.IsNullOrWhiteSpace(query)
                ? "Enter a search term in the title bar."
                : "Results for " + query;
            if (!string.IsNullOrWhiteSpace(query))
            {
                DocumentsPane.Visibility = Visibility.Collapsed;
            }
        }
    }
}
~~~

Put `TitleSearch` in `TitleBar.CustomContent` and set `WindowChrome.IsHitTestVisibleInChrome="True"` so the search box receives input in the draggable area. `fluence:StackPanel` handles spacing between the controls.

Select **Search documents** to display the query in `DocumentStatus`. The search is a text-only demo. The `BackRequested` handler returns to the document list. The `PaneToggleRequested` handler shows or hides it.

## See the result

![Configure a window and title bar in light mode](../screenshots/tutorials/window-and-title-bar-light.png)

![Configure a window and title bar in dark mode](../screenshots/tutorials/window-and-title-bar-dark.png)

See [FluenceWindow](../controls/fluence-window.md), [TitleBar](../controls/fluence-window.md#title-bar), and [Windows and backdrop support](../csharp/requirements.md#windows-and-backdrop-support).
