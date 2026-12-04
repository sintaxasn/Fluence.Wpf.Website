# Running the Gallery

Run the Fluence.Wpf Gallery to try controls in different themes and read the XAML and C# behind each example. It covers window chrome, navigation, inputs, dialogs, and layout. Find a specific example through the [control catalog](../controls.md).

## Download a release

Pick a [Fluence.Wpf release](https://github.com/sintaxasn/Fluence.Wpf/releases) with a ZIP that starts with `Fluence.Wpf.Demo-v`. Choose the target framework in the filename that matches your runtime. Follow that release's runtime requirements, extract the ZIP, and run the Gallery executable.

## Build from source

Clone the repository and build the Gallery project for a framework installed on your Windows machine:

```powershell
git clone https://github.com/sintaxasn/Fluence.Wpf.git
cd Fluence.Wpf
dotnet build Fluence.Wpf.Demo/Fluence.Wpf.Demo.csproj -c Release -f net10.0-windows10.0.26100.0
dotnet run --project Fluence.Wpf.Demo/Fluence.Wpf.Demo.csproj -c Release -f net10.0-windows10.0.26100.0
```

If you're developing for .NET Framework 4.7.2, build the Gallery with `net472`. You can read the page XAML and code-behind in [`Fluence.Wpf.Demo`](../../Fluence.Wpf.Demo/) while you try the controls, or open the source links in each guide. Use Windows to build and run the Gallery with WPF and the native visual effects.

The home page uses a themed Fluence illustration with acrylic in the featured row above the solid control catalog. High Contrast uses solid surfaces.

![Gallery home in light mode](../screenshots/gallery/home-light.png)

![Gallery home in dark mode](../screenshots/gallery/home-dark.png)

## Compare acrylic material

Open **Acrylic** to compare the fixed direct brush with a host that follows a theme recipe. Switch between Default and Base or force the solid fallback. The popup sample shows the solid fallback when the source lives in the main window. [AcrylicElement guide](../controls/acrylic-element.md)

Open **Colors > Background** to compare the Default and Base recipes in **Acrylic Background** and **Accent Acrylic Background**. Choose a different accent in **Settings** to see the accent recipes update. The adjacent swatches show the solid paint tokens.

## Compare Mica colors

The Colors gallery's **Layer on Mica Base Alt** example lets the existing window backdrop show through the sample's overlay brushes. Its Tertiary swatch stays opaque.

The **Mica Background** swatches show the solid Base and Base Alt fallback brushes. Their copy actions provide the window settings `SystemBackdropType="Mica"` and `SystemBackdropType="Tabbed"`. See [Windows and backdrop support](requirements.md#windows-and-backdrop-support).
