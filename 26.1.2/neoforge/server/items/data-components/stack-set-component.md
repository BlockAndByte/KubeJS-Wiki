---
title: Set a component by ID
topic_id: core.server.stack-set-component
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-set-component.example
section: Server scripts
related:
  - core.server.data-component-patch-text
  - core.server.data-component-map-text
  - core.server.data-component-type
  - core.server.guide-parts-stack
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:damage': 9
	})
	console.info('stack-set-component ' + stack.toItemString())
})
```

## What it does

Sets the hoe’s damage to nine points.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.set('minecraft:damage', 9)` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
