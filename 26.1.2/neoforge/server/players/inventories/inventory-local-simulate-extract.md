---
title: Preview an extraction
topic_id: core.server.inventory-local-simulate-extract
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-simulate-extract.example
section: Server scripts
related:
  - core.server.player-update
  - core.server.inventory-local-simulate-insert
  - core.server.player-cursor
  - core.server.inventory-local-contents
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.extractItem(index, amount, true)` previews the stack you could take without removing it.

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
	// Store the extract item result in taken.
	// Index, amount, simulate only.
	const taken = inventory.extractItem(2, 2, true)
	console.info(
		'inventory-local-simulate-extract ' +
			(taken.getCount() + ' / ' + inventory.getStackInSlot(2).getCount())
	)
})
```

## What it does

This example uses a temporary nine-slot container. The simulated extraction returns two diamonds. The original stack still holds three.
