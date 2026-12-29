---
title: "Size and offset a tooltip texture"
summary: "Draw the apple texture at three sizes and shift the last copy to the right."
topic_id: addon.tooltipjs.apple
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.apple.example1
---

Draw the apple texture at three sizes and shift the last copy to the right.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/apple.js`.

## Syntax

`TooltipJSEvents.gatherComponents(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:apple'` | Only handle this item. |
| `callback` | `event => { … }` | Arrange the components before rendering. |

Here `ui` is `tjs$TooltipUtil` and `path` is `'minecraft:textures/item/apple.png'`. Use the PNG resource path, including `.png`.

`ui.texture(texture)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `texture` | `path` | Draw at the default 16 by 16 pixels. |

`ui.texture(texture, width, height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `texture` | `path` | Use the same image. |
| `width` | `24` | Set the width. |
| `height` | `24` | Set the height. |

`ui.texture(texture, x, y, width, height)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `texture` | `path` | Use the full image. |
| `x` | `4` | Shift right four pixels. |
| `y` | `0` | Keep the original vertical position. |
| `width` | `12` | Draw 12 pixels wide. |
| `height` | `12` | Draw 12 pixels tall. |

`event.add(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `ui.texture(path)` | Append this component to the tooltip. |

## Example

```javascript
// Compare the same texture at three sizes.
TooltipJSEvents.gatherComponents('minecraft:apple', event => {
	let ui = tjs$TooltipUtil
	let path = 'minecraft:textures/item/apple.png'
	event.add(ui.texture(path))
	// Draw at 24 by 24 pixels.
	event.add(ui.texture(path, 24, 24))
	// Move the smaller image four pixels right.
	event.add(ui.texture(path, 4, 0, 12, 12))
})
```

## What it does

Hover over an apple to compare the 16-, 24- and 12-pixel images. The final call moves the image within the tooltip. The offsets change where it draws rather than selecting a region of the PNG. Leave room for the offset when placing other components beside it.
