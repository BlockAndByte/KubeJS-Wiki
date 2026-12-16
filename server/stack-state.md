---
layout: wiki
title: "Store block state properties"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const stack = Item.of('minecraft:oak_stairs', {
		'minecraft:block_state': { facing: 'east' }
	})
	console.info('stack-state ' + stack.toItemString())
})
```

## What it does

Stores an east-facing block state on the stair item. The script does not place the stairs.

## Issues

> On the tested build, calling `stack.setBlockStateProperties({ facing: 'east' })` raised a Java method conflict (`IncompatibleClassChangeError`) and stopped the event handler. Supply the component when creating the stack, as shown above.
