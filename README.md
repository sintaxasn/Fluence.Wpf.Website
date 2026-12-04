# Fluence.Wpf website and documentation

This repository contains the Fluence.Wpf public website, its Markdown documentation, and the assets used by those pages. It is independent of the [Fluence.Wpf source repository](https://github.com/sintaxasn/Fluence.Wpf). The website does not build the WPF library and does not publish NuGet or PowerShell Gallery packages.

## Repository layout

```text
Fluence.Wpf.Website/
├── website/    Docusaurus source, configuration, and site-specific static files
├── docs/       Website documentation and synced source reference pages
└── assets/     Shared documentation and website assets
```

Do not copy documentation into Docusaurus plugin directories. The site reads Markdown from `../docs` and shared images from `../assets`; files under `website/static/` are reserved for site-specific assets and generated feature captures.

## Prerequisites and local development

CI uses Node.js 24 and pnpm 10.33.0. The package accepts Node.js 20 or Node.js 22 and newer; use Node.js 24 locally to match CI. From the repository root:

```powershell
Set-Location website
pnpm install --frozen-lockfile
pnpm start
```

The local server prints its address. If the pnpm shim is unavailable, use Corepack with the pinned release, for example `corepack pnpm@10.33.0 install --frozen-lockfile` and `corepack pnpm@10.33.0 start`.

To check and build the site from `website/`:

```powershell
pnpm typecheck
pnpm check:docs-transform
pnpm build
pnpm serve
```

The production build checks documentation links and anchors. `pnpm check:docs-transform` covers the custom Markdown transform only; it is not a site-wide link check. Website builds do not require .NET or the WPF source checkout.

The site defaults to `https://fluencewpf.com/` with base path `/`; `FLUENCE_SITE_URL` and `FLUENCE_BASE_URL` remain available for intentional overrides. Keep these defaults for the production deployment.

## C# walkthroughs and screenshots

The six C# lessons in `docs/csharp/usage.md` and `docs/how-to/` run from `samples/Fluence.Wpf.Docs.Walkthroughs/` on Windows with the .NET 10 SDK and PowerShell 7. The sample uses the bundled `Fluence.Wpf` `0.9.1` archive in `samples/Fluence.Wpf.Docs.Walkthroughs/packages/`. Its [provenance record](samples/Fluence.Wpf.Docs.Walkthroughs/packages/PROVENANCE.md) identifies the source commit and package hash. The package is a local documentation dependency; the website's Node build does not restore or run it.

From the website repository root, restore and build against the explicit local source, then run one example:

```powershell
pwsh ./samples/Fluence.Wpf.Docs.Walkthroughs/Build-Walkthroughs.ps1 -PackageSource ./samples/Fluence.Wpf.Docs.Walkthroughs/packages
dotnet run --project ./samples/Fluence.Wpf.Docs.Walkthroughs/Fluence.Wpf.Docs.Walkthroughs.csproj -c Release --no-build -- --example basic-usage
```

The other `--example` values are `window-and-title-bar`, `theme-and-accent`, `inputs-and-data`, `navigation-and-tabs`, and `dialogs-and-feedback`. The [sample README](samples/Fluence.Wpf.Docs.Walkthroughs/README.md) describes the windows and capture behavior. Its build script defaults to the bundled package folder; `-PackageSource <directory>` selects another local folder containing `Fluence.Wpf.0.9.1.nupkg`.

When a source change affects a walkthrough:

1. Build a `Fluence.Wpf.0.9.1.nupkg` from the intended Fluence.Wpf source checkout. It can be anywhere on disk. Review the source state and use `samples/Fluence.Wpf.Docs.Walkthroughs/Update-Package.ps1 -PackageFile <archive> -SourceCommit <sha> -SourceState <description>` to copy the archive and record its provenance. Review the changed package and `packages/PROVENANCE.md`.
2. Change the matching XAML window and code-behind in `samples/Fluence.Wpf.Docs.Walkthroughs/`. Compare the lesson's embedded XAML/C# excerpt with those files, then update its explanation and source links. The lessons use selected teaching excerpts, so inspect them manually rather than assuming exact whole-file equality.
3. Run the script below to restore, build, and capture all six windows in both themes. Review the 12 PNGs in `docs/screenshots/tutorials/` for layout, text, theme, and light/dark pairing. The capture uses a visible Windows desktop.

   ```powershell
   pwsh ./samples/Fluence.Wpf.Docs.Walkthroughs/Build-Walkthroughs.ps1 -PackageSource ./samples/Fluence.Wpf.Docs.Walkthroughs/packages -UpdateLockFile
   pwsh ./samples/Fluence.Wpf.Docs.Walkthroughs/Build-Walkthroughs.ps1 -PackageSource ./samples/Fluence.Wpf.Docs.Walkthroughs/packages -Capture
   ```

4. Run `pnpm typecheck`, `pnpm check:docs-transform`, and `pnpm build` from `website/`. Review the generated pages and links in both themes. The separate Windows walkthrough CI job also checks the sample build; the Node site build stays independent.

The sample's package version is pinned. When a newer version is intentionally adopted, update the sample package reference, local archive, lock file, scripts, provenance, and lesson commands together.

## Documentation and source code workflow

The website reads Markdown under `docs/`. The source repository owns `docs/api/`, `docs/powershell/reference/`, `docs/controls.md`, `docs/theming.md`, and `docs/winui-parity.md`; this repository contains synced copies of those paths. Other website documentation is authored here. Keep links relative where possible. Links to code, issues, and source documentation that live in the library repository should point to the source repository on GitHub.

For source changes that affect the docs, use a separate checkout of [Fluence.Wpf](https://github.com/sintaxasn/Fluence.Wpf):

- **C# API reference:** update source XML comments or the API generator in the code checkout. Generated `docs/api/` pages are synced here by the source repository's documentation workflow. Corrections belong in source comments or the generator.
- **PowerShell reference:** update the module's comment-based help in the code checkout. The source repository generates `docs/powershell/reference/` with Alt3.Docusaurus.Powershell and syncs it here. Remove obsolete `.md` pages when a generator replaces them with `.mdx` pages.
- **Source-authored guides:** update `docs/controls.md`, `docs/theming.md`, and `docs/winui-parity.md` in the code checkout; their copies are synced here.
- **New control guides:** control guides under `docs/controls/` are authored here, so a control can reach the synced catalog before its guide exists. `pnpm build` and `pnpm start` then write a starter guide for each catalog link without a page (`website/plugins/control-pages.mjs`). The starter uses the catalog row and the synced C# API page, shows screenshots only when both approved light and dark captures exist, and joins the Controls sidebar category that holds its catalog section's other guides. It begins with a `fluence-generated-control-page` comment, is rewritten on each build, and is removed if the catalog stops linking it. The source repository's documentation sync does not commit it. To author the guide, delete the comment, complete the page, and commit it; the build leaves it unchanged from then on.
- **Feature captures:** run the feature capture workflow in the code checkout on Windows, following its current `Capture-FeatureAnimations.ps1` instructions. Review the exported light and dark animations and posters, then copy the approved site images into `website/static/images/features/`. The capture requires a staged PowerShell module, a visible desktop, and FFmpeg; it cannot be run by the website build.
- **Other documentation:** edit the canonical pages in this repository when the change is website documentation. If the content describes source behavior, verify it against the code checkout before merging.

The backdrop capture uses this site's `website/static/images/features/backdrops-realme-pad-2.jpg` behind the live window. Use an unlocked interactive desktop and pass the image's absolute path to the source script with `-WallpaperPath` whenever the run includes backdrop variants. The Light GIF runs Light Mica -> Light Acrylic -> Dark Acrylic; the Dark GIF runs Dark Mica -> Dark Acrylic -> Light Acrylic. Each PNG poster shows settled Acrylic in its initial theme. The script records the wallpaper hash and capture geometry; it does not change the Windows desktop wallpaper. The backdrop window is centered in the wallpaper host. The 1.8 overscan factor extends the centered wallpaper image beyond that host so the full-width website section can remain aligned with the capture. To refresh only these variants from the website repository root, run these commands sequentially:

```powershell
$wallpaper = (Resolve-Path 'website/static/images/features/backdrops-realme-pad-2.jpg').Path
$captureScript = 'C:\path\to\Fluence.Wpf\Fluence.Wpf.PowerShell.Module\build\Capture-FeatureAnimations.ps1'
powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -File $captureScript -Only backdrops-light -WallpaperPath $wallpaper -WallpaperOverscan 1.8
powershell.exe -NoProfile -STA -ExecutionPolicy Bypass -File $captureScript -Only backdrops-dark -WallpaperPath $wallpaper -WallpaperOverscan 1.8
```

Review both source timelines for an active, visible window and wallpaper host. From `website/`, run `node scripts/backdrop-geometry.mjs --verify-source <Fluence.Wpf checkout>` to confirm that the Light and Dark captures share the same wallpaper geometry and match this site's wallpaper. Copy the approved `backdrops-{light,dark}.{gif,png}` files from the source checkout's `website/static/images/features/` into the matching paths here, then run `node scripts/backdrop-geometry.mjs --write <Fluence.Wpf checkout>` to record their geometry and hashes in `src/pages/backdrops.geometry.json`. Run `node scripts/backdrop-geometry.mjs --check` whenever those files or the wallpaper change. The Features page uses that record to align the section wallpaper with the captured window image at its rendered size.

The imported pair uses a 750 x 510 frame centered at (2185, 825) in a 5120 x 2160 wallpaper host. The 6000 x 4000 JPEG has SHA-256 `F14A669DD8F3304FD437D74A2D24F81E1FEF83828FAD9A15C61CFB599D45A3C0` and was drawn at 9216 x 6144 from (-2048, -1992). Both captures use the Release .NET Framework 4.7.2 library built from Fluence.Wpf commit `018299e64b5da308b2550188ca93308fbbb0ad4b` with DLL SHA-256 `9C6DA4236784697B96E750372CFBCD12C384B35648973716E414EE0D7870B794`. The run used a local copy of that revision's capture script with an isolated output directory and explicit window ordering to keep the wallpaper directly behind the active capture window. The capture copy has SHA-256 `C3ACD7DCD03B825E6259F2A329986A384D2230A3D3922957B190B0E040BB80B9`. The checked-in `backdrops.geometry.json` records the wallpaper and media hashes used by the Features page. Each GIF contains 180 active, visible frames with 60 frames per state. Each poster shows settled Acrylic.

Review imports for complete light/dark pairs, correct links, and consistent filenames. The source checkout and this website repository have separate histories; do not assume relative paths between them.

## Navigation and theme

The website has Home, Features, Controls, C# Library, PowerShell, and About destinations. Controls, C# Library, and PowerShell use independent sidebars; use Docusaurus `ref` entries for cross-section navigation to preserve sidebar ownership.

Theme accents and typography are maintained in the website source. Keep accessible contrast, keyboard focus, narrow-screen layouts, theme changes, and reduced-motion behavior in scope for visual edits.

## Licensing and provenance

The Fluence.Wpf website source adapted from PSAppDeployToolkit is licensed under GNU LGPL version 2.1. Preserve the website's `LICENSE` and `NOTICE.md`, including upstream attribution and notices. The Fluence.Wpf documentation and project assets retain their BSD 3-Clause licensing; preserve their BSD license and attribution notices when importing them. These licenses apply to their respective materials and do not replace one another.

## Publishing

The site runs on Cloudflare Workers and is published by Cloudflare Workers Builds through its GitHub app. Production builds use the site URL defaults above. The build settings live in the Cloudflare dashboard, not in this repository. The current settings use root directory `website`, build command `pnpm build`, deploy command `npx wrangler@latest deploy` for `main`, and `npx wrangler preview` for other branches. Each build reports as the `Workers Builds: fluence-wpf-website` check.

Every push to `main` deploys the production site, including the documentation commits that the source repository's docs-sync workflow pushes. Builds for other branches, such as pull request branches, create a Preview deployment instead. The GitHub Actions workflows build and check the site but do not deploy it.

`website/wrangler.jsonc` configures the Worker: its name, compatibility date, observability, and the static assets served from `build/`. `wrangler preview` requires its `previews` block, even when the block is empty. After `pnpm build`, check a change to this file from `website/` with `npx wrangler deploy --dry-run`.

Publishing the website does not publish the WPF library, NuGet packages, or PowerShell Gallery packages.
