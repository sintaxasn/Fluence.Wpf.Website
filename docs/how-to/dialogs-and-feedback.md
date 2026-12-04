# Show a dialog and feedback

Add a confirmation dialog to the window from the [Basic walkthrough](../csharp/usage.md). Selecting **Save changes** opens the dialog. The window then reports the outcome through `InfoBar` and `ProgressBar`. Use your project namespace wherever the examples say `MyApp`.

## Declare the window

Replace the window contents with the save button, `InfoBar`, and progress indicator. For the whole window, see [DialogsAndFeedbackWindow.xaml](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/DialogsAndFeedbackWindow.xaml).

~~~xml
<fluence:StackPanel Width="460" HorizontalAlignment="Center" VerticalAlignment="Center" Spacing="16">
    <fluence:TextBlock Text="Ask for confirmation and report the outcome." />
    <fluence:Button Content="Save changes" Appearance="Accent" Click="Save_Click"
                    HorizontalAlignment="Left" />
    <fluence:InfoBar x:Name="SaveInfo" Title="Ready" Message="No changes saved yet."
                     IsOpen="True" />
    <fluence:ProgressBar x:Name="SaveProgress" Value="0" />
</fluence:StackPanel>
~~~

## Wire the interaction

Replace `MainWindow.xaml.cs` and match the namespace in your XAML. The standalone sample uses the same handlers in [DialogsAndFeedbackWindow.xaml.cs](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/DialogsAndFeedbackWindow.xaml.cs).

~~~csharp
using System;
using System.Windows;
using System.Threading.Tasks;
using Fluence.Wpf;
using Fluence.Wpf.Controls;
namespace MyApp
{
    public partial class MainWindow : FluenceWindow
    {
        public MainWindow()
        {
            InitializeComponent();
        }

        private void Save_Click(object sender, RoutedEventArgs e)
        {
            _ = SaveAsync();
        }

        private async Task SaveAsync()
        {
            ContentDialog dialog = new ContentDialog()
            {
                Title = "Save changes?",
                Content = "Confirm the sample save action.",
                PrimaryButtonText = "Save",
                CloseButtonText = "Cancel",
            };
            try
            {
                ContentDialogResult result = await dialog.ShowAsync().ConfigureAwait(true);
                if (result is ContentDialogResult.Primary)
                {
                    ShowSaved();
                }
                else
                {
                    SaveInfo.Title = "Canceled";
                    SaveInfo.Message = "No changes were saved.";
                    SaveInfo.Severity = InfoBarSeverity.Informational;
                }
            }
            catch (InvalidOperationException ex)
            {
                ShowSaveError(ex.Message);
            }
            catch (OperationCanceledException ex)
            {
                ShowSaveError(ex.Message);
            }
        }

        private void ShowSaveError(string message)
        {
            SaveInfo.Title = "Save failed";
            SaveInfo.Message = message;
            SaveInfo.Severity = InfoBarSeverity.Error;
        }

        private void ShowSaved()
        {
            SaveProgress.Value = 100;
            SaveInfo.Title = "Saved";
            SaveInfo.Message = "Your changes are up to date.";
            SaveInfo.Severity = InfoBarSeverity.Success;
        }

    }
}
~~~

`fluence:StackPanel` spaces the button, `InfoBar`, and progress indicator. `Save_Click` starts `SaveAsync`, which waits for `ContentDialog.ShowAsync()` to return. When you confirm, the example sets progress to 100 and shows **Saved**. When you cancel, it reports that nothing was saved. The handler also shows `InvalidOperationException` and `OperationCanceledException` in the `InfoBar`. The example simulates saving by updating the UI.

## See the result

![Show a dialog and feedback in light mode](../screenshots/tutorials/dialogs-and-feedback-light.png)

![Show a dialog and feedback in dark mode](../screenshots/tutorials/dialogs-and-feedback-dark.png)

Look up dialog results in [ContentDialog](../controls/content-dialog.md), choose a severity in [InfoBar](../controls/info-bar.md), or browse the [control catalog](../controls.md) for other ways to report status.
