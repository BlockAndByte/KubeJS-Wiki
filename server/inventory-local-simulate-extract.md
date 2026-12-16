---
layout: wiki
title: "Preview an extraction"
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
	// Store the extract item result in taken.
	const taken = inventory.extractItem(2, 2, true)
	console.info(
		'inventory-local-simulate-extract ' +
			(taken.getCount() + ' / ' + inventory.getStackInSlot(2).getCount())
	)
})
```

## What it does

This example uses a temporary nine-slot container. The simulated extraction returns two diamonds. The original stack still holds three.
