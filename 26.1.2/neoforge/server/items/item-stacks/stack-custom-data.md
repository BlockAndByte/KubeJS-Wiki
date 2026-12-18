---
title: Store custom data
topic_id: core.server.stack-custom-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-custom-data.example
section: Server scripts
related:
  - core.server.stack-entity-data
  - core.server.stack-custom-name
  - core.server.stack-state
  - core.server.stack-potion
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:custom_data': { harvests: 3 }
	})
	console.info('stack-custom-data ' + stack.toItemString())
})
```

## What it does

Stores `harvests` in the hoe’s custom data. The stack string shows the value as `3.0d` (a double).

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setCustomData({ harvests: 3 })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
