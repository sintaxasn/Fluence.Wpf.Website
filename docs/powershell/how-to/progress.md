# Show progress during a long task

Use `Show-FluenceProgress` when the script needs to keep working while a window shows a message, an optional detail line, and a progress bar. It returns a handle immediately. Only the script can close the progress window.

## Open, update, and close

Keep the handle for every update and close the window in `finally`:

```powershell
$progress = Show-FluenceProgress -Title 'Setup' -Message 'Preparing' -Detail 'Step 1 of 3'
try
{
    # Do the first step here.
    Update-FluenceProgress -Handle $progress -Message 'Installing' -Detail 'Step 2 of 3'
    # Do the second step here.
    Update-FluenceProgress -Handle $progress -Message 'Finishing' -Detail 'Step 3 of 3'
}
finally
{
    Close-FluenceProgress -Handle $progress
}
```

Only one progress window may be open at a time. A second open call throws. Closing an already closed handle has no effect.

The progress window accepts `-Title` and `-TitleBarIcon`. See [title-bar customization](dialogs.md#customize-the-title-bar) for icon formats. Progress does not expose `-ShowIcon`.

![Indeterminate progress window in light mode](../images/progress-indeterminate-light.png)

## Report measured progress

![Progress window in light mode](../images/progress-light.png)

![Progress window in dark mode](../images/progress-dark.png)

The bar is indeterminate until `-PercentComplete` is supplied on the open or an update call. Values outside 0 to 100 are clamped. Switch back with `Update-FluenceProgress -Indeterminate`.

```powershell
$progress = Show-FluenceProgress -Message 'Copying files' -PercentComplete 0
try
{
    $files = @(Get-ChildItem -LiteralPath $source -File)
    for ($i = 0; $i -lt $files.Count; $i++)
    {
        Copy-Item -LiteralPath $files[$i].FullName -Destination $destination
        Update-FluenceProgress -Handle $progress -Detail $files[$i].Name -PercentComplete (100 * ($i + 1) / $files.Count)
    }
    Update-FluenceProgress -Handle $progress -Message 'Finishing' -Detail '' -Indeterminate
}
finally
{
    Close-FluenceProgress -Handle $progress
}
```

An empty `-Detail` hides that line. An omitted property keeps its current value.

## Keep an inline window responsive

On an STA thread, the window shares your script’s dispatcher. If a long operation never yields or calls a module command, the window can look frozen. Call `Update-FluenceProgress` during the operation so WPF can process its queue, even when you have no new text to display.

```powershell
$job = Start-Job { Start-Sleep -Seconds 20 }
while ($job.State -eq 'Running')
{
    Update-FluenceProgress -Handle $progress
    Start-Sleep -Seconds 2
}
```

On an MTA caller, the module owns a separate STA UI runspace and its progress window paints between updates. Check `$progress.Mode` for `Inline` or `Runspace`. A modal dialog on the inline thread pauses progress painting until it closes.

## Position the window

Progress is centered and topmost by default. Use `-Position TopRight` or `BottomRight`, `-NotTopmost`, and `-Width` to adjust it. Width defaults to 450 device independent pixels.

```powershell
$progress = Show-FluenceProgress -Message 'Installing' -Position BottomRight -NotTopmost -Width 400
```

## Command details

- [Show-FluenceProgress](../reference/Show-FluenceProgress.mdx), [Update-FluenceProgress](../reference/Update-FluenceProgress.mdx), [Close-FluenceProgress](../reference/Close-FluenceProgress.mdx)
- [Progress handle fields](../reference/result-objects.md#fluenceprogresshandle)
- [UI threading](../explanation.md#where-the-ui-thread-comes-from)
