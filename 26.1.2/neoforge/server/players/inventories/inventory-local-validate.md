---
title: Check whether a slot accepts a stack
topic_id: core.server.inventory-local-validate
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-validate.example
section: Server scripts
related:
  - core.server.inventory-local-mutable
  - core.server.server-snapshots
  - core.server.check-slot-permissions
  - core.server.inventory-local-clear-all
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.isItemValid(index, stack)` checks whether a slot allows the item. Simulate insertion to check capacity.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.setStackInSlot(2, Item.of('3x minecraft:diamond'))` Index, stack.

## Example

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Load the SimpleContainer Java class.
	const Container = Java.loadClass('net.minecraft.world.SimpleContainer')
	// Create the inventory object used below.
	const inventory = new Container['(int)'](9)
	// Index, stack.
	inventory.setStackInSlot(2, Item.of('3x minecraft:diamond'))
	// Index, stack.
	inventory.setStackInSlot(5, Item.of('minecraft:stick'))
	console.info(
		// Index, stack.
		'inventory-local-validate ' + inventory.isItemValid(0, Item.of('minecraft:diamond_hoe'))
	)
})
```

## What it does

This example uses a temporary nine-slot container. Slot zero accepts the diamond hoe.
