---
title: Read and change open form values
topic_id: addon.kubeui.values
kind: reference
addon_id: kubeui
checked_kubejs: 26.1.2-8.0.9
folders:
  - client_scripts
section: Addons
---

Use the context supplied by the open screen. The first argument identifies the control. For setters, the next argument supplies its new value.

| Control | Write and read | Result in the open form |
| --- | --- | --- |
| Notes | `setTextAreaValue`, `getTextAreaValue` | The text changed from `old` to `changed`. |
| Dropdown and radio buttons | `setDropdownValue`, `getDropdownValue`, `setRadioValue`, `getRadioValue` | Both selections changed from stone to iron. |
| Quantity and rating | `setNumberValue`, `getNumberValue`, `setRatingValue`, `getRatingValue` | The quantity was 7 and the rating was 4. |
| Selections | `getKeybindValue`, `getSelectedListItems`, `getCheckboxGroupValues` | Key code 65, no selected rows and iron checked. |
| Color | `setColor`, `getColor` | White (`0xffffff`) came back as `-1`, the signed value of opaque white (`0xffffffff`). |
| Progress | `setProgress`, `getProgress` | Passing a value alone gave 4. Passing 6 with a maximum of 9 gave 6. |

## Change the screen

Both `KubeUIEvents.screenOpen` and `KubeUIEvents.screenClose` supplied the same title in `event.title` and a non-null context in `event.screen`.

Passing `false` to `setEnabled` and `setVisible` disabled and hid the button. Calling `shake()` started the timer. A label added with `update` appeared in `dumpTree()`.

With `transitionTo`, the next screen opened with the supplied duration of 80 ms. Omitting the duration selected 200 ms.

## Give an item

The context method `giveItem` sends a give command. The player with command permission received one diamond hoe. For a reward available to ordinary players, use a server action that checks eligibility.
