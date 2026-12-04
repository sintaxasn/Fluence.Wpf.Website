# PowerShell basic usage

Run this from an interactive Windows desktop after [installing the module](installation.md). The script asks whether to continue. Choose Yes to open the deployment note form.

## 1. Import the module

For an installed module:

```powershell
Import-Module Fluence.Wpf.PowerShell
```

From a staged repository checkout, import the manifest path shown in [installation](installation.md#source-checkout). You can check the available functions with `Get-Command -Module Fluence.Wpf.PowerShell`.

## 2. Show a message

```powershell
$answer = Show-FluenceMessage -Title 'Setup' -Message 'Create a deployment note?' -Icon Question -Buttons YesNo

if ($answer -ne 'Yes')
{
    return
}
```

The command returns the clicked button name, such as `Yes` or `No`. Closing a Yes/No message with Esc or the title bar returns `No`.

![Message dialog in light mode](images/message-light.png)

![Message dialog in dark mode](images/message-dark.png)

## 3. Ask for validated values

```powershell
$prompts = @(
    New-FluencePrompt -Name Application -Message 'Application name' -ValidateNotEmpty
    New-FluencePrompt -Name Owner -Message 'Deployment owner' -DefaultValue 'IT'
)

$result = Show-FluenceDialog -Title 'Deployment note' -Message 'What are you deploying?' -Prompts $prompts -Buttons 'Save', 'Cancel'

if ($result.Save)
{
    "Deployment note: $($result.Application), owner $($result.Owner)"
}
```

Clear the application name and click Save. Validation keeps the dialog open when you try to save with a blank name. Check `$result.Save` before reading the input values. The result has a property for each named prompt and a Boolean flag for each button, plus `Cancelled` and `TimedOut`.

Here is the form with sample values in both themes.

![Form dialog in light mode](images/dialog-form-light.png)

![Form dialog in dark mode](images/dialog-form-dark.png)

## 4. Put it in a script

Save the import and the two examples above, in order, as `DeploymentNote.ps1`. With the module installed, run the script from a PowerShell console. It stops after displaying and reading values, before any deployment work.

Use the [forms walkthrough](how-to/forms-and-validation.md) for other input types and validation rules, or the [Functions Reference](reference/README.md) for parameters and return values.
