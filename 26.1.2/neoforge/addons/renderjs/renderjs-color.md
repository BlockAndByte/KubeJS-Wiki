---
title: Pack a GUI color
topic_id: addon.renderjs.renderjs-color
kind: guide
addon_id: renderjs
folders:
  - client_scripts
examples:
  - addon.renderjs.renderjs-color.example
section: Addons
---

**Folder** [`kubejs/client_scripts/`](../../client/index.md)

Pack red, green, blue and alpha channels into a single number.

## Syntax

`event.argb(red, green, blue, alpha)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `red` | `1` | Intensity of the red channel. |
| `green` | `2` | Intensity of the green channel. |
| `blue` | `3` | Intensity of the blue channel. |
| `alpha` | `4` | Opacity of the colour. |

`event.argb(red, green, blue, alpha)` takes alpha last and stores it in the high byte. The example passes 1, 2, 3 and 4 to produce `0x04010203`.

## Example

```javascript
// Limit logging to one frame after the player joins.
let colorChecked = false

// Pack red, green, blue and alpha channels into a single number.
RenderJSEvents.onGuiPreRender(event => {
	if (colorChecked || !Client.player) return
	colorChecked = true
	// Supply alpha last and check its position in the packed value.
	// Red, green, blue, alpha.
	const color = event.argb(1, 2, 3, 4)
	console.info('Alpha first in result ' + (color === 0x04010203))
})
```

## What it does

The fourth argument became the high byte. The remaining bytes contained red, green and blue in order.
