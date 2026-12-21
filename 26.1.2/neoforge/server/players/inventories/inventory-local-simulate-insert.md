---
title: Preview a slot insertion
topic_id: core.server.inventory-local-simulate-insert
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-simulate-insert.example
section: Server scripts
related:
  - core.server.player-listener
  - core.server.player-update
  - core.server.inventory-local-simulate-extract
  - core.server.inventory-local-insert-any
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.insertItem(index, stack, true)` returns what would be left over without changing the slot.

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
	// Index, stack, simulate only.
	const rest = inventory.insertItem(2, Item.of('64x minecraft:diamond'), true)
	console.info(
		'inventory-local-simulate-insert ' +
			(rest.getCount() + ' / ' + inventory.getStackInSlot(2).getCount())
	)
})
```

## What it does

This example uses a temporary nine-slot container. With three diamonds already present, simulating 64 more leaves a remainder of three. The original slot still holds three.
