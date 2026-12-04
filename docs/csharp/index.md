# Introduction to the C# library

Add a Fluent control to a WPF window you already have, or start with `FluenceWindow` and apply a theme across the app. Bindings, commands, templates, and dispatcher work follow the WPF model you already use.

## The shortest path to a working window

1. Check [requirements](requirements.md) for supported Windows and target frameworks.
2. [Install the package or add a project reference](installation.md).
3. Follow the [basic walkthrough](usage.md) to apply a theme, create a `FluenceWindow`, and add a control.
4. Run the [Gallery](gallery.md) to try complete examples and see how the controls behave together.

The consuming application does not need the Windows App SDK or WinUI runtime. See [requirements](requirements.md) for framework and Windows support.

## Choose the next reference

- Find controls for navigation, input, dialogs, status, or layout in the [control catalog](../controls.md).
- Copy a working example from the [walkthroughs](../how-to/window-and-title-bar.md) for window chrome, themes and accents, inputs, navigation, or dialogs.
- Look up properties, methods, events, enums, and namespaces in the [C# API reference](../api/index.md).
- Find `DynamicResource` keys, accent roles, High Contrast behavior, and theme-aware markup in the [theme guide](../theming.md).
- Check keyboard access, automation, High Contrast, and right-to-left layout before you ship. [Accessibility reference](../reference/accessibility.md)

## What belongs in the application

Fluence supplies controls, templates, theme resources, window chrome, automation peers, and markup extensions. Your app supplies view models, navigation history, commands, persistence, and startup. Control APIs follow WPF conventions unless a guide calls out a Fluent-specific behavior.

The library is available under the [BSD 3-Clause license](license.md).
