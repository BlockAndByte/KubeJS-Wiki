---
title: Hide an item tooltip
topic_id: core.server.stack-hide-tooltip
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-hide-tooltip.example
section: Server scripts
related:
  - core.server.stack-dye
  - core.server.inspect-tint-layers
  - core.server.stack-hide-additional
  - core.server.stack-dye-tooltip
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

Set `hide_tooltip` in the stack’s `tooltip_display` component to hide the whole tooltip.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:diamond_hoe[tooltip_display={ hide_tooltip: true }]')
	console.info('stack-hide-tooltip ' + stack.toItemString())
})
```

## What it does

Sets `hide_tooltip` to true on the hoe.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setTooltipHidden()` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
