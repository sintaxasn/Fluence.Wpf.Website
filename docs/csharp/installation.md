# Install Fluence.Wpf in a project

Add the latest stable `Fluence.Wpf` package from [nuget.org](https://www.nuget.org/packages/Fluence.Wpf) to your WPF app project.

```powershell
dotnet package add Fluence.Wpf --project YourApp.csproj
```

Use `dotnet package add` with the .NET 10 SDK. With the .NET 9 SDK or earlier, use `dotnet add YourApp.csproj package Fluence.Wpf`. Add `--version <version>` to either command to pin a release. See the [Microsoft CLI reference](https://learn.microsoft.com/dotnet/core/tools/dotnet-package-add).

In Visual Studio, open **Manage NuGet Packages** for the WPF project, search for **Fluence.Wpf**, choose a version, and install. In Package Manager Console:

```powershell
Install-Package Fluence.Wpf -ProjectName YourApp
```

After adding the package, [build a first app](usage.md).

## Use a source checkout

To try unreleased changes, work from a checkout of the [Fluence.Wpf library repository](https://github.com/sintaxasn/Fluence.Wpf). Run the project reference or packing commands below from the library checkout root. Set `$appProject` to the path of your WPF app's `.csproj`.

```powershell
git clone https://github.com/sintaxasn/Fluence.Wpf.git
Set-Location ./Fluence.Wpf
$appProject = 'C:\path\to\YourApp\YourApp.csproj' # Replace with your app's actual project path.
```

## Reference the library project

From the library checkout root, add a project reference to your WPF application:

```powershell
dotnet add $appProject reference ./Fluence.Wpf/Fluence.Wpf.csproj
```

## Build a local NuGet package

Pack the library checkout and add the resulting local package to your application. Read the package version from the same project and configuration.

```powershell
dotnet pack ./Fluence.Wpf/Fluence.Wpf.csproj -c Release -o ./artifacts
$packageSource = (Resolve-Path ./artifacts).Path
$version = (dotnet msbuild ./Fluence.Wpf/Fluence.Wpf.csproj -getProperty:PackageVersion -p:Configuration=Release -p:TargetFramework=net472 -nologo).Trim()
dotnet add $appProject package Fluence.Wpf --version $version --no-restore
dotnet restore $appProject --source $packageSource --source https://api.nuget.org/v3/index.json
```

NuGet reads the Fluence package from the local output directory and uses the additional feed to resolve dependencies. If your environment requires a specific dependency feed, use that feed in the command.

## Initialize resources

[Build a first app](usage.md) to initialize the theme and open a window.
