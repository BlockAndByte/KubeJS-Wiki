---
title: "Draw a custom tooltip meter"
summary: "Draw a turquoise meter beneath a diamond using the custom rendering callback."
topic_id: addon.tooltipjs.bar
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.bar.example1
---

Draw a turquoise meter beneath a diamond using the custom rendering callback.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/bar.js`.

## Syntax

`TooltipJSEvents.gatherComponents(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond'` | Only handle this item. |
| `callback` | `event => { … }` | Arrange the components before rendering. |

`tjs$TooltipUtil.custom(width, height, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `width` | `48` | Reserve the full width of the track. |
| `height` | `8` | Reserve six pixels for the bar and two for spacing. |
| `callback` | `(font, x, y, graphics, matrix, buffers) => { … }` | Draw relative to the component origin using the supplied graphics context. |

`graphics.fill(left, top, right, bottom, color)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `left` | `x` | Start at the left edge. |
| `top` | `y` | Start at the top edge. |
| `right` | `x + 48` | Draw the full track. The second fill ends at `x + 36`. |
| `bottom` | `y + 6` | Draw six pixels high. |
| `color` | <code>0xFF303640 &#124; 0</code> | Use a signed ARGB value for the dark background. |

`event.add(component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `component` | `bar` | Append this component to the tooltip. |

## Example

```javascript
// Draw a small durability-style meter on a diamond.
TooltipJSEvents.gatherComponents('minecraft:diamond', event => {
	// Reserve a rectangle 48 pixels wide and 8 pixels high.
	let bar = tjs$TooltipUtil.custom(48, 8, (font, x, y, graphics, matrix, buffers) => {
		// Draw a dark track across the component.
		graphics.fill(x, y, x + 48, y + 6, 0xFF303640 | 0)
		// Fill three quarters of the track in turquoise.
		graphics.fill(x, y, x + 36, y + 6, 0xFF35DBCB | 0)
	})
	event.add(bar)
})
```

## What it does

The diamond displays a 48-pixel track with 36 pixels filled. This is a fixed example at 75%. For a changing value, compute the filled width from your own data.

The final `| 0` converts each ARGB color to a signed 32-bit integer. Passing the unsigned background value directly caused a conversion error in Rhino.
