---
title: Clear matching stacks
topic_id: core.server.inventory-local-clear-match
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-clear-match.example
section: Server scripts
related:
  - core.server.check-slot-permissions
  - core.server.inventory-local-clear-all
  - core.server.inventory-local-count-items
  - core.server.inventory-local-count-all
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.clear(ingredient)` removes matching stacks and leaves the other items alone.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.clear('minecraft:diamond')`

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
	inventory.clear('minecraft:diamond')
	console.info(
		'inventory-local-clear-match ' +
			(inventory.count() + ' / ' + inventory.getStackInSlot(5).id)
	)
})
```

## What it does

This example uses a temporary nine-slot container. Removes the diamonds and leaves one stick in slot 5.
