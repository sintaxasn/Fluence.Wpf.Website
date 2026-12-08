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

Use Node.js 24 and pnpm 10.33.0, matching the versions declared in `website/package.json`. From the repository root:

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

### Planned hosting: Cloudflare Pages

After release approval, open **Workers & Pages > Create application > Pages > Import existing Git repository** in the Cloudflare dashboard, then select `Fluence.Wpf.Website`. Configure the project as follows:

| Setting | Value |
| --- | --- |
| Production branch | `main` |
| Root directory | `website` |
| Build command | `pnpm build` |
| Build output directory | `build` |
| `NODE_VERSION` | `24` |
| `PNPM_VERSION` | `10.33.0` |
| Custom domain | `fluencewpf.com` |

Cloudflare Pages Git integration automatically builds branches and may publish preview deployments. Creating the integrated project can therefore make a public preview and, if `main` is selected and builds successfully, publish production content to its Pages hostname before the custom domain is attached. Defer project creation and Git integration until release approval. Then use the Pages project’s **Custom domains** workflow to attach `fluencewpf.com`. Because this is an apex domain, it must be an active Cloudflare zone with its nameservers pointed to Cloudflare; complete the DNS steps shown in the dashboard. Keep the Docusaurus URL and base path defaults above.

See Cloudflare's [Git integration guide](https://developers.cloudflare.com/pages/get-started/git-integration/) and [build configuration](https://developers.cloudflare.com/pages/configuration/build-configuration/).

## Documentation and source code workflow

The website reads Markdown under `docs/`. The source repository owns `docs/api/`, `docs/powershell/reference/`, `docs/controls.md`, `docs/theming.md`, and `docs/winui-parity.md`; this repository contains synced copies of those paths. Other website documentation is authored here. Keep links relative where possible. Links to code, issues, and source documentation that live in the library repository should point to the source repository on GitHub.

For source changes that affect the docs, use a separate checkout of [Fluence.Wpf](https://github.com/sintaxasn/Fluence.Wpf):

- **C# API reference:** update source XML comments or the API generator in the code checkout. Generated `docs/api/` pages are synced here by the source repository's documentation workflow. Corrections belong in source comments or the generator.
- **PowerShell reference:** update the module's comment-based help in the code checkout. The source repository generates `docs/powershell/reference/` with Alt3.Docusaurus.Powershell and syncs it here. Remove obsolete `.md` pages when a generator replaces them with `.mdx` pages.
- **Source-authored guides:** update `docs/controls.md`, `docs/theming.md`, and `docs/winui-parity.md` in the code checkout; their copies are synced here.
- **Feature captures:** run the feature capture workflow in the code checkout on Windows, following its current `Capture-FeatureAnimations.ps1` instructions. Review the exported light and dark animations and posters, then copy the approved site images into `website/static/images/features/`. The capture requires a staged PowerShell module, a visible desktop, and FFmpeg; it cannot be run by the website build.
- **Other documentation:** edit the canonical pages in this repository when the change is website documentation. If the content describes source behavior, verify it against the code checkout before merging.

Review imports for complete light/dark pairs, correct links, and consistent filenames. The source checkout and this website repository have separate histories; do not assume relative paths between them.

## Navigation and theme

The website has Home, Features, Controls, C# Library, PowerShell, and About destinations. Controls, C# Library, and PowerShell use independent sidebars; use Docusaurus `ref` entries for cross-section navigation to preserve sidebar ownership.

Theme accents and typography are maintained in the website source. Keep accessible contrast, keyboard focus, narrow-screen layouts, theme changes, and reduced-motion behavior in scope for visual edits.

## Licensing and provenance

The Fluence.Wpf website source adapted from PSAppDeployToolkit is licensed under GNU LGPL version 2.1. Preserve the website's `LICENSE` and `NOTICE.md`, including upstream attribution and notices. The Fluence.Wpf documentation and project assets retain their BSD 3-Clause licensing; preserve their BSD license and attribution notices when importing them. These licenses apply to their respective materials and do not replace one another.

The controls feature GIFs were captured from a Release net472 library built at source revision `1e9b0dcf4b31ea90470e1825990f7fb422434709`, with the then-uncommitted version changes from 0.9.7 to 0.9.8 in `Directory.Build.props` and the PowerShell module manifest. The staged library reported `0.9.8+1e9b0dcf4b31ea90470e1825990f7fb422434709` and had SHA-256 `C85467B01F5E3D8DB5F9BD8D3EFE8D408201A5452718866DF48DAA2EEDFFF4D5`. Capture used a temporary modification of `Capture-FeatureAnimations.ps1`: 50 samples per second with PNG encoding deferred until after sampling. That modification is not present in the source revision.

Both files contain 100 frames with 20 ms GIF delays. The sampled elapsed time covers 99 intervals; the target was 1,980 ms. These timing measurements describe capture, not guaranteed browser playback.

| File | SHA-256 | Sampled elapsed | Maximum sample gap |
| --- | --- | ---: | ---: |
| `controls-light.gif` | `2E3AF75B898466FB134837E180718A24F025ECE14A8F74F2D5A0E6CB5574340C` | 1,971.80 ms | 33.60 ms |
| `controls-dark.gif` | `AB7D93722EC2CA7C7021EAD6B5981C87686C4D561C761B13B189732D75E886F2` | 1,938.93 ms | 35.02 ms |


The theme, accent, and backdrop clips use separate 50 fps captures of each actual WPF state from the same staged library above. The last 12 frames of each two-second state crossfade into the next captured state, including the return to the first. These fades are editorial and do not assert that the controls animate theme or backdrop changes. The measured source sampling gaps were at most 41.92 ms; timing is not a guarantee of browser playback. Backdrop images use the centered Realme wallpaper at cover scale, and their reduced-motion Acrylic posters and geometry were refreshed with the same capture.

| GIF | SHA-256 | Frames | Equal adjacent frames | Loop seam mean RGB difference | Maximum capture gap |
| --- | --- | ---: | ---: | ---: | ---: |
| `themes-light.gif` | `C47D07D6EB26E55196A2FFF1C05E5588537BBD9561DEE357542F0A5C0982BC12` | 300 | 2 | 0.027 | 37.55 ms |
| `themes-dark.gif` | `BFD46183584CE5325CA81167EF4CF71D21AA3557F740E126471A60A1B6AA4B08` | 300 | 6 | 0.028 | 41.92 ms |
| `accents-light.gif` | `187468E906418FF1A087D4AED5056B77A99DB099CE37C8197EB66A5F639CF33B` | 900 | 32 | 0.000 | 38.77 ms |
| `accents-dark.gif` | `58593287DD13088DAC8A5664C5DEE07CF1AD6A6D0D3BCF0CC1C61A50E35B6F5E` | 900 | 17 | 0.023 | 34.66 ms |
| `backdrops-light.gif` | `2AF2C944FA1623BF7E9511A69B03F2885BF771BC0387594D3AA7E37312AF6FD4` | 300 | 9 | 0.009 | 41.28 ms |
| `backdrops-dark.gif` | `8D47D6BC8760898A8E98D934941872CCE85AB4E02B11670BF7EA9237E776C2F2` | 300 | 4 | 0.011 | 41.22 ms |

All six have 20 ms GIF frame delays. Their source timelines and temporary capture and compositing scripts are under the source checkout's ignored `artifacts/feature-animation/` directory; the scripts were not committed as a replacement for the existing capture workflow.

## Publishing

The planned production host is Cloudflare Pages using the configuration above. Project creation and Git integration are deferred until release approval because they can trigger public preview and production deployments. Publishing the website does not publish the WPF library, NuGet packages, or PowerShell Gallery packages.
