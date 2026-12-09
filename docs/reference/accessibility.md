# Accessibility

Fluence.Wpf inherits keyboard, focus, and UI Automation behavior where the WPF base control provides it. Custom controls expose their own behavior through peers in `Fluence.Wpf.Automation`. Open the Gallery's Accessibility page to try focus order, High Contrast, automation, and right-to-left layout.

![Gallery accessibility page in light mode](../screenshots/gallery/accessibility-light.png)

![Gallery accessibility page in dark mode](../screenshots/gallery/accessibility-dark.png)

## Provide names and keyboard paths

- Give icon-only and otherwise unlabeled controls an accessible name with `AutomationProperties.Name`. Check that the name describes the action rather than the icon.
- Check the Tab order and complete each task using a keyboard. Include custom content in title bars, navigation panes, dialogs, and flyouts.
- Keep a visible focus indicator. Application templates should use the published focus resources.
- Check Light, Dark, and High Contrast for readable text, status, focus, and selection. Do not convey status through color alone.
- Check reduced-motion behavior for application animations, and exercise the UI with a screen reader on the Windows versions you support.

For example, give an icon-only button a name:

```xml
<fluence:Button AutomationProperties.Name="Refresh">
    <fluence:Button.Icon>
        <fluence:FontIcon Glyph="&#xE72C;" />
    </fluence:Button.Icon>
</fluence:Button>
```

## Check custom controls

Each control creates its peer, and it may also inherit WPF automation behavior. The peer implementations and their XML comments document the providers and patterns they expose. [Fluence.Wpf.Automation](https://github.com/sintaxasn/Fluence.Wpf/tree/main/Fluence.Wpf/Automation)

| Control | Custom automation peer |
| --- | --- |
| `AutoSuggestBox` | `AutoSuggestBoxAutomationPeer` |
| `BreadcrumbBar` | `BreadcrumbBarAutomationPeer` |
| `Card` | `CardAutomationPeer` |
| `ColorPicker` | `ColorPickerAutomationPeer` |
| `ContentDialog` | `ContentDialogAutomationPeer` |
| `DatePicker` | `DatePickerAutomationPeer` |
| `DropDownButton` | `DropDownButtonAutomationPeer` |
| `FlyoutPresenter` | `FlyoutPresenterAutomationPeer` |
| `FontIcon` | `FontIconAutomationPeer` |
| `HyperlinkButton` | `HyperlinkButtonAutomationPeer` |
| `Image` | `ImageAutomationPeer` |
| `InfoBadge` | `InfoBadgeAutomationPeer` |
| `InfoBar` | `InfoBarAutomationPeer` |
| `NavigationView` | `NavigationViewAutomationPeer` |
| `NavigationViewItem` | `NavigationViewItemAutomationPeer` |
| `NumberBox` | `NumberBoxAutomationPeer` |
| `PersonPicture` | `PersonPictureAutomationPeer` |
| `PipsPager` | `PipsPagerAutomationPeer` |
| `ProgressRing` | `ProgressRingAutomationPeer` |
| `RatingControl` | `RatingControlAutomationPeer` |
| `SelectorBarItem` | `SelectorBarItemAutomationPeer` |
| `SplitButton` | `SplitButtonAutomationPeer` |
| `TeachingTip` | `TeachingTipAutomationPeer` |
| `TextBlock` | `TextBlockAutomationPeer` |
| `TimePicker` | `TimePickerAutomationPeer` |
| `TitleBar` | `TitleBarAutomationPeer` |
| `ToggleSplitButton` | `ToggleSplitButtonAutomationPeer` |
| `ToggleSwitch` | `ToggleSwitchAutomationPeer` |

The [automation peer tests](../../Fluence.Wpf.Tests/Control/Rules/AutomationPeerTests.cs) and [accessible name tests](../../Fluence.Wpf.Tests/Control/Rules/AccessibilityNameTests.cs) are executable checks.

## Test appearance as well as events

High Contrast brushes update from Windows system colors. Try your own controls and overrides in each theme, then use the keyboard and a screen reader to check interaction. Use the [Gallery](../../Fluence.Wpf.Demo/README.md) as a visual reference.
