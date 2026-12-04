# Contributing to the PowerShell module

Start with the [module setup and build guide](../../Fluence.Wpf.PowerShell.Module/README.md) to stage the assemblies and run the examples. Read the root [contribution guide](../../CONTRIBUTING.md) for rules that apply to the whole repository.

Build the module separately from `Fluence.Wpf.sln`. The module build stages the library. Then run `build/Test-Module.ps1` from the module directory to run PSScriptAnalyzer and Pester.

Key references:

- [Module source and package layout](../../Fluence.Wpf.PowerShell.Module/README.md#project-layout)
- [Build and test the module](../../Fluence.Wpf.PowerShell.Module/README.md#run-the-module-gate)
- [Command reference generation](../../Fluence.Wpf.PowerShell.Module/README.md#build-reference-and-packages)
- [Runnable examples](../../Fluence.Wpf.PowerShell.Module/examples/README.md)
- [Module design explanation](explanation.md)

Command reference pages are generated from comment-based help in the public function source. Update that help and regenerate the reference when command behavior changes.
