---
title: "Trace a tooltip through all three events"
summary: "Log the line, entry and component counts for oak planks without changing the tooltip."
topic_id: addon.tooltipjs.inspect
kind: guide
addon_id: tooltipjs
section: Addons
folders:
  - client_scripts
examples:
  - addon.tooltipjs.inspect.example1
---

Log the line, entry and component counts for oak planks without changing the tooltip.

Requires [TooltipJS 1.0.1](overview.md). Save the script in `kubejs/client_scripts/mods/tooltipjs/inspect.js`.

## Syntax

`TooltipJSEvents.itemToolTip(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Check the current stack and read its text lines. |

`TooltipJSEvents.gatherComponents(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Count the entries before conversion. |

`TooltipJSEvents.renderToolTip(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Count the ready-to-draw components. |

In the text callback use `event.getStack()`, `event.getTooltipFlag()` and `event.getToolTips()`. In the other two callbacks, read `event.getEvent().itemStack` and `event.getTooltips()`. The capital T in `getToolTips` matters.

## Example

```javascript
// Inspect the first oak plank tooltip without changing it.
let plankTextSeen = false
let plankGatherSeen = false
let plankRenderSeen = false

TooltipJSEvents.itemToolTip(event => {
	if (plankTextSeen || event.getStack().id !== 'minecraft:oak_planks') return
	plankTextSeen = true
	let advanced = event.getTooltipFlag().isAdvanced()
	let count = event.getToolTips().size()
	console.info('Plank text lines ' + count + ', advanced ' + advanced)
})

TooltipJSEvents.gatherComponents(event => {
	if (plankGatherSeen || event.getEvent().itemStack.id !== 'minecraft:oak_planks') return
	plankGatherSeen = true
	console.info('Plank entries ' + event.getTooltips().size())
})

TooltipJSEvents.renderToolTip(event => {
	if (plankRenderSeen || event.getEvent().itemStack.id !== 'minecraft:oak_planks') return
	plankRenderSeen = true
	console.info('Plank components ' + event.getTooltips().size())
})
```

## What it does

With ordinary tooltips enabled, oak planks produced one text line, one gathered entry and one rendered component. Check `logs/kubejs/client.log` for the three messages. Minecraft can request text before the first visible hover.

Each listener runs for all items and checks the stack inside the callback. The three flags log each stage only once per script load. For a single item, prefer the [item-filtered form](stick.md).
