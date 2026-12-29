---
title: "Insert and remove tooltip components"
summary: "Change the fuel hint on coal and inspect the component count before drawing."
topic_id: addon.tooltipjs.coal
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.coal.example1
---

Change the fuel hint on coal and inspect the component count before drawing.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/coal.js`.

## Syntax

`TooltipJSEvents.itemToolTip(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:coal'` | Only handle this item. |
| `callback` | `event => { … }` | Edit the text lines. |

`lines.add(line)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `line` | `Text.gray('Fuel')` | Append a short line through event.tooltipWrapper. |

`event.removeTooltip(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `event.tooltipSize - 1` | Remove the last text line when event.isAdvanced() is true. |

`TooltipJSEvents.gatherComponents(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:coal'` | Only handle this item. |
| `callback` | `event => { … }` | Arrange the components before rendering. |

`event.remove(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `1` | Remove the second component only after checking the text. |

`ui.translate(key)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `key` | `'container.furnace'` | Build the furnace label in the client language. |

`event.add(index, component)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `1` | Insert below the name. |
| `component` | `ui.translate('container.furnace')` | Supply the translated label. |

`TooltipJSEvents.renderToolTip(item, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:coal'` | Only handle this item. |
| `callback` | `event => { … }` | Inspect the components just before drawing. |

`console.info(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `event.tooltips.size()` | Log the first count once. |

## Example

```javascript
// Replace a short fuel hint with a longer one in advanced mode.
TooltipJSEvents.itemToolTip('minecraft:coal', event => {
	let lines = event.tooltipWrapper
	lines.add(Text.gray('Fuel'))
	if (event.isAdvanced()) {
		event.removeTooltip(event.tooltipSize - 1)
		lines.add(Text.gray('Smelts eight items'))
	}
})

// Replace the short hint with a localized furnace label.
TooltipJSEvents.gatherComponents('minecraft:coal', event => {
	let ui = tjs$TooltipUtil
	if (event.tooltips.size() === 2) {
		let hint = event.tooltips.get(1).left().orElse(null)
		if (hint && hint.string === 'Fuel') event.remove(1)
	}
	// Keep the name first.
	event.add(1, ui.translate('container.furnace'))
})

// Log the first component count once per script load.
let countedCoal = false
// Inspect the assembled tooltip before Minecraft draws it.
TooltipJSEvents.renderToolTip('minecraft:coal', event => {
	if (countedCoal) return
	countedCoal = true
	console.info(event.tooltips.size())
})
```

## What it does

In normal mode the tooltip shows **Coal** and **Furnace** in English. The first render logged two components. With advanced tooltips enabled, the item ID and **Smelts eight items** also appear.

The text event edits plain lines. In the gathering event, `event.tooltips` contains entries that hold either text or a component. The guard checks the text side before removing the short hint. The render event sees the assembled list and can run every frame, so the example logs only once.
