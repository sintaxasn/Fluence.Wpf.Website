# Basic walkthrough

Open the WPF project where you [installed Fluence](installation.md). This example applies a theme and opens a window with a text box and a button. Replace `MyApp` with your project's namespace throughout. The code works with C# 7.3 and later.

## Initialize the application

Remove `StartupUri` from `App.xaml`. This lets your startup code apply the theme before it opens the window.

```xml
<Application x:Class="MyApp.App"
             xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
             xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml" />
```

Apply the theme and show the window in `App.xaml.cs`.

```csharp
using System.Windows;
using Fluence.Wpf;

namespace MyApp
{
    public partial class App : Application
    {
        protected override void OnStartup(StartupEventArgs e)
        {
            base.OnStartup(e);
            ApplicationThemeManager.Apply(ApplicationTheme.Auto);
            MainWindow = new MainWindow();
            MainWindow.Show();
        }
    }
}
```

`Auto` follows the Windows app theme and uses the system accent by default. Leave `Generic.xaml` to the theme manager.

## Declare the window and its layout

Replace `MainWindow.xaml` with this window. The `x:Class` must match the code-behind namespace and class.

```xml
<fluence:FluenceWindow x:Class="MyApp.MainWindow"
    xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
    xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
    xmlns:fluence="http://schemas.fluencewpf.com"
    Title="My first Fluent window" Width="800" Height="540"
    Background="{DynamicResource ApplicationBackgroundBrush}">
    <fluence:StackPanel Spacing="16" HorizontalAlignment="Center" VerticalAlignment="Center">
        <fluence:TextBlock Text="Enter your name" />
        <fluence:TextBox x:Name="NameInput" Width="330" />
        <fluence:Button Content="Say hello" Click="SayHello_Click" Appearance="Accent" />
        <fluence:TextBlock x:Name="ResultText" />
    </fluence:StackPanel>
</fluence:FluenceWindow>
```

The background follows theme changes through `DynamicResource`. The `StackPanel` leaves 16 device-independent pixels between controls.

## Handle the click

Replace `MainWindow.xaml.cs` with the code that handles **Say hello**.

```csharp
using System.Windows;
using Fluence.Wpf.Controls;

namespace MyApp
{
    public partial class MainWindow : FluenceWindow
    {
        public MainWindow()
        {
            InitializeComponent();
        }

        private void SayHello_Click(object sender, RoutedEventArgs e)
        {
            ResultText.Text = "Hello " + NameInput.Text;
        }
    }
}
```

Build and run the project from Visual Studio, or run `dotnet run --project YourApp.csproj` from a terminal. Enter a name and select **Say hello**.

## Continue

Add a [title bar](../how-to/window-and-title-bar.md) to this window, pick another control from the [catalog](../controls.md), or [run the Gallery](gallery.md) to try the controls.

To reproduce the screenshots, run the [standalone walkthrough sample](https://github.com/sintaxasn/Fluence.Wpf.Website/tree/main/samples/Fluence.Wpf.Docs.Walkthroughs). It uses the bundled 0.9.1 package. From the website repository root, build it with `pwsh ./samples/Fluence.Wpf.Docs.Walkthroughs/Build-Walkthroughs.ps1 -PackageSource ./samples/Fluence.Wpf.Docs.Walkthroughs/packages`, then run `dotnet run --project ./samples/Fluence.Wpf.Docs.Walkthroughs/Fluence.Wpf.Docs.Walkthroughs.csproj -c Release --no-build -- --example basic-usage`.

These screenshots show the standalone sample in light and dark themes:

![Basic walkthrough window in light mode](../screenshots/tutorials/basic-usage-light.png)

![Basic walkthrough window in dark mode](../screenshots/tutorials/basic-usage-dark.png)
