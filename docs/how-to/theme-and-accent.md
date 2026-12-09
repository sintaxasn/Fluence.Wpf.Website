# Change theme, accent and backdrop

Theme and accent settings update shared application resources. The backdrop button changes a property on just this window. To try all three, start with the [Basic walkthrough](../csharp/usage.md) and use your project namespace in place of `MyApp`.

## Declare the window

Replace the contents of the tutorial window with the controls below. The complete window is in [ThemeAndAccentWindow.xaml](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/ThemeAndAccentWindow.xaml).

~~~xml
<fluence:StackPanel Width="460" HorizontalAlignment="Center" VerticalAlignment="Center" Spacing="16">
    <fluence:TextBlock Text="Change the application resources and window backdrop." />
    <WrapPanel>
        <fluence:Button Content="Light" Click="Light_Click" Margin="0,0,8,0" />
        <fluence:Button Content="Dark" Click="Dark_Click" Margin="0,0,8,0" />
        <fluence:Button Content="System" Click="System_Click" />
    </WrapPanel>
    <WrapPanel>
        <fluence:Button Content="Blue accent" Appearance="Accent" Click="Blue_Click" Margin="0,0,8,0" />
        <fluence:Button Content="Purple accent" Appearance="Accent" Click="Purple_Click" />
    </WrapPanel>
    <fluence:Button Content="Toggle backdrop" Click="Backdrop_Click"
                    HorizontalAlignment="Left" />
    <fluence:TextBlock x:Name="ThemeStatus" />
</fluence:StackPanel>
~~~

## Wire the interaction

Use these handlers in `MainWindow.xaml.cs` with the namespace from your XAML. See [ThemeAndAccentWindow.xaml.cs](https://github.com/sintaxasn/Fluence.Wpf.Website/blob/main/samples/Fluence.Wpf.Docs.Walkthroughs/ThemeAndAccentWindow.xaml.cs) for the standalone sample.

~~~csharp
using System.Windows;
using System.Windows.Media;
using Fluence.Wpf;
using Fluence.Wpf.Controls;
namespace MyApp
{
    public partial class MainWindow : FluenceWindow
    {
        public MainWindow()
        {
            InitializeComponent();
            ThemeStatus.Text = "Following system theme and accent";
        }

        private void Light_Click(object sender, RoutedEventArgs e)
        {
            ApplicationThemeManager.Apply(ApplicationTheme.Light);
            ThemeStatus.Text = "Light theme";
        }

        private void Dark_Click(object sender, RoutedEventArgs e)
        {
            ApplicationThemeManager.Apply(ApplicationTheme.Dark);
            ThemeStatus.Text = "Dark theme";
        }

        private void System_Click(object sender, RoutedEventArgs e)
        {
            ApplicationThemeManager.Apply(ApplicationTheme.Auto);
            ApplicationAccentColorManager.ApplySystemAccent();
            ThemeStatus.Text = "System theme and accent";
        }

        private void Blue_Click(object sender, RoutedEventArgs e)
        {
            ApplicationAccentColorManager.ApplyCustomAccent(Color.FromRgb(0x00, 0x78, 0xD4));
            ThemeStatus.Text = "Blue accent";
        }

        private void Purple_Click(object sender, RoutedEventArgs e)
        {
            ApplicationAccentColorManager.ApplyCustomAccent(Color.FromRgb(0x88, 0x57, 0xB7));
            ThemeStatus.Text = "Purple accent";
        }

        private void Backdrop_Click(object sender, RoutedEventArgs e)
        {
            SystemBackdropType = SystemBackdropType is WindowBackdropType.Mica
                ? WindowBackdropType.None
                : WindowBackdropType.Mica;
            ThemeStatus.Text = "Backdrop: " + SystemBackdropType;
        }
    }
}
~~~

`fluence:StackPanel` leaves 16 device-independent pixels between the controls and button rows. Light, Dark, and System call `ApplicationThemeManager.Apply`. Choose blue or purple to pin an accent. Both buttons show the current color because they use `Appearance="Accent"`. Choose System to return to the Windows accent through `ApplySystemAccent`.

`Backdrop_Click` switches this window's `SystemBackdropType` between `Mica` and `None`. You can also pass a backdrop when you call `ApplicationThemeManager.Apply`.

## Pin a brand accent

By default a custom accent is a seed for a calculated palette. Use the `exact` option when the visible primary fill must match specified Light and Dark colors:

~~~csharp
Color light = Color.FromRgb(0x87, 0xAB, 0xC8);
Color dark = Color.FromRgb(0xAC, 0xCB, 0xDF);
ApplicationAccentColorManager.ApplyCustomAccent(light, dark, exact: true);
~~~

Call `ApplicationAccentColorManager.ApplySystemAccent()` to follow Windows again. High Contrast control colors continue to follow system roles.

## Add per-theme values

Put application-specific values in a `ThemeDictionary` and consume them with `DynamicResource` so they update when the theme changes. This example defines a brush for Light, Dark, and a fallback for other themes; choose an appropriate system brush for your High Contrast design.

~~~xml
<Grid>
    <Grid.Resources>
        <fluence:ThemeDictionary>
            <fluence:ThemeDictionary.ThemeDictionaries>
                <fluence:ThemeResourceDictionary ThemeKey="Light">
                    <SolidColorBrush x:Key="HeroBrush" Color="#EEEEEE" />
                </fluence:ThemeResourceDictionary>
                <fluence:ThemeResourceDictionary ThemeKey="Dark">
                    <SolidColorBrush x:Key="HeroBrush" Color="#333333" />
                </fluence:ThemeResourceDictionary>
                <fluence:ThemeResourceDictionary ThemeKey="Default">
                    <SolidColorBrush x:Key="HeroBrush" Color="{DynamicResource {x:Static SystemColors.WindowColorKey}}" />
                </fluence:ThemeResourceDictionary>
            </fluence:ThemeDictionary.ThemeDictionaries>
        </fluence:ThemeDictionary>
    </Grid.Resources>
    <Border Background="{DynamicResource HeroBrush}" />
</Grid>
~~~

## See the result

![Change theme, accent and backdrop in light mode](../screenshots/tutorials/theme-and-accent-light.png)

![Change theme, accent and backdrop in dark mode](../screenshots/tutorials/theme-and-accent-dark.png)

See the [theme resource reference](../theming.md) and [theme pipeline](../explanation/theme-pipeline.md) for the resource keys and publish behavior.

## Gallery appearance examples

The Gallery home screenshots show the themed lockup and control catalog. The button examples resolve the system accent through the shared resources.

![Fluence gallery home using the light theme](../screenshots/gallery/home-light.png)

![Fluence gallery home using the dark theme](../screenshots/gallery/home-dark.png)

Compare the button surfaces and accent shades in Light and Dark.

![Gallery button examples using the light theme](../screenshots/gallery/buttons-light.png)

![Gallery button examples using the dark theme](../screenshots/gallery/buttons-dark.png)

The gallery can pin a custom accent independently of the light or dark theme. These captures show the same button page with blue and orange accent ramps.

![Button gallery with blue accent](../screenshots/gallery/buttons-light-accent-blue.png)

![Button gallery with orange accent](../screenshots/gallery/buttons-light-accent-orange.png)

The [screenshot manifest](../screenshots/gallery/manifest.json) lists the captured routes and states. It records that offscreen WPF rendering omits native DWM backdrops and shadows.
