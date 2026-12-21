---
title: Hide attribute modifiers in tooltip data
topic_id: core.server.stack-hide-additional
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-hide-additional.example
section: Server scripts
related:
  - core.server.inspect-tint-layers
  - core.server.stack-hide-tooltip
  - core.server.stack-dye-tooltip
  - core.server.stack-speed
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

List `minecraft:attribute_modifiers` in `tooltip_display.hidden_components` to hide that part of the tooltip.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of(
		'minecraft:diamond_hoe[tooltip_display={ hidden_components: ["minecraft:attribute_modifiers"] }]'
	)
	console.info('stack-hide-additional ' + stack.toItemString())
})
```

## What it does

Lists only `minecraft:attribute_modifiers` in the hidden components.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setAdditionalTooltipHidden()` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
