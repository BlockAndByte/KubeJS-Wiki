---
layout: wiki
title: "Insert without choosing a slot"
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
	// Store the of result in rest.
	const rest = inventory.insertItem(Item.of('minecraft:diamond'), false)
	console.info(
		'inventory-local-insert-any ' +
			(rest.isEmpty() + ' / ' + inventory.count('minecraft:diamond'))
	)
})
```

## What it does

This example uses a temporary nine-slot container. The insertion leaves no remainder and increases the diamond count to four.
