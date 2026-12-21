---
title: Hide the dye color in tooltip data
topic_id: core.server.stack-dye-tooltip
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-dye-tooltip.example
section: Server scripts
related:
  - core.server.stack-hide-tooltip
  - core.server.stack-hide-additional
  - core.server.stack-speed
  - core.server.stack-block
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Use `tooltip_display.hidden_components` to hide the dye information while keeping the color component on the stack.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of(
		'minecraft:leather_chestplate[dyed_color=0x12AB34, tooltip_display={ hidden_components: ["minecraft:dyed_color"] }]'
	)
	console.info('stack-dye-tooltip ' + stack.toItemString())
})
```

## What it does

Keeps the dye color and adds `minecraft:dyed_color` to the list of hidden tooltip components.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setDyedColorWithTooltip(0x12AB34)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
