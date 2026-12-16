---
layout: wiki
title: "Set entity data on a spawn egg"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:pig_spawn_egg', {
		'minecraft:entity_data': { id: 'minecraft:pig', Age: -100 }
	})
	console.info('stack-entity-data ' + stack.toItemString())
})
```

## What it does

Stores pig data with age `-100` on the spawn egg. This example only inspects the stack.

## Issues

> On the tested build, calling `stack.setEntityData({ id: 'minecraft:pig', Age: -100 })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
