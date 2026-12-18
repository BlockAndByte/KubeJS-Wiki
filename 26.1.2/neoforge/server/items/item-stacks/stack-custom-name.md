---
title: Set a custom name
topic_id: core.server.stack-custom-name
kind: guide
folders:
  - server_scripts
examples:
  - core.server.stack-custom-name.example
section: Server scripts
related:
  - core.server.stack-loot-table
  - core.server.stack-base-color
  - core.server.stack-custom-data
  - core.server.stack-name
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const stack = Item.of('minecraft:diamond_hoe', {
		'minecraft:custom_name': { text: 'Harvest' }
	})
	console.info('stack-custom-name ' + stack.toItemString())
})
```

## What it does

Names the hoe `Harvest`.

## Issues

> On KubeJS 26.1.2-8.0.8, calling `stack.setCustomName(Text.of('Harvest'))` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
