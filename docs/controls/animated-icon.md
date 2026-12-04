# AnimatedIcon

Use `AnimatedIcon` when an icon should react to a named state change. Define the shared drawing and transitions in an `AnimatedIconSource`, then give each presenter its own `State`.

## Appearance

| Light | Dark |
| --- | --- |
| ![AnimatedIcon in Light](../screenshots/controls/animated-icon-light.png) | ![AnimatedIcon in Dark](../screenshots/controls/animated-icon-dark.png) |

## Example

```xml
<StackPanel xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
            xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml"
            xmlns:fluence="http://schemas.fluencewpf.com">
    <StackPanel.Resources>
        <fluence:PathIconSource x:Key="StatusMark" Data="M2,2 L14,2 14,14 2,14 Z" />
        <fluence:AnimatedIconSource x:Key="StatusIcon" Icon="{StaticResource StatusMark}">
            <fluence:AnimatedIconSource.Transitions>
                <fluence:AnimatedIconTransition FromState="Idle" ToState="Active">
                    <fluence:AnimatedIconTransition.Storyboard>
                        <Storyboard FillBehavior="Stop">
                            <DoubleAnimation Storyboard.TargetProperty="(UIElement.RenderTransform).(RotateTransform.Angle)"
                                             From="0" To="360" Duration="0:0:2" />
                        </Storyboard>
                    </fluence:AnimatedIconTransition.Storyboard>
                </fluence:AnimatedIconTransition>
            </fluence:AnimatedIconSource.Transitions>
        </fluence:AnimatedIconSource>
    </StackPanel.Resources>
    <fluence:AnimatedIcon Width="40" Height="40" State="{Binding StatusState}"
                          Source="{StaticResource StatusIcon}" />
</StackPanel>
```

Change `StatusState` from `Idle` to `Active` to play the transition. A second presenter can use the same source and change state independently. Keep the state understandable when motion is disabled; the Gallery's radar example also provides an explicit replay button.

- [Control catalog](../controls.md#layout-and-editing-controls)
- [Gallery example](../../Fluence.Wpf.Demo/Pages/GalleryButtonsPage.xaml)
- [C# API reference](../api/Fluence.Wpf.Controls/AnimatedIcon.md)
- [Control source](../../Fluence.Wpf/Controls/AnimatedIcon.cs)
