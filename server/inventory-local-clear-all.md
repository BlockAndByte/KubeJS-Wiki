---
layout: wiki
title: "Clear all slots"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the SimpleContainer Java class.
	const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Create the inventory object used below.
	const inventory = new Container['(int)'](9)
	inventory.setStackInSlot(2, Item.of('3x minecraft:diamond'))
	inventory.setStackInSlot(5, Item.of('minecraft:stick'))
	inventory.clear()
	console.info('inventory-local-clear-all ' + inventory.isEmpty())
})
```

## What it does

This example uses a temporary nine-slot container. After clearing all slots the empty check returns `true`.
