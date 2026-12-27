---
title: "Replace a tooltip"
topic_id: core.client.clear-tooltip-lines
kind: guide
folders:
  - client_scripts
examples:
  - core.client.clear-tooltip-lines.example1
---

Save this in `kubejs/client_scripts/clear-tooltip-lines.js`. Restart Minecraft and open a world.

## Syntax

`tooltip.clear()`

This call takes no arguments. It removes every line present at that point.

## Example

```javascript
// Replace the stick tooltip.
ItemEvents.modifyTooltips(event => {
	// Select the stick and edit its list of lines.
	event.modify('minecraft:stick', tooltip => {
		tooltip.clear()
		tooltip.add([Text.of('Stick for crafting')])
	})
})
```

For bold gold text with italics turned off, replace `Text.of('Stick for crafting')` with `Text.of('Stick for crafting').gold().bold().italic(false)`. Keep any following calls on the same component.

## What it does

The stick shows the replacement line instead of its usual name.
