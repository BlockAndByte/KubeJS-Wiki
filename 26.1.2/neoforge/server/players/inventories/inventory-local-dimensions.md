---
title: Read the inventory dimensions
topic_id: core.server.inventory-local-dimensions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-dimensions.example
section: Server scripts
related:
  - core.server.player-inventory
  - core.server.inventory-local-contents
  - core.server.player-grid
  - core.server.inventory-local-limit
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.width` and `inventory.height` describe columns and rows of slots.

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
		'inventory-local-dimensions ' + (inventory.width + ' / ' + inventory.height)
	)
})
```

## What it does

This example uses a temporary nine-slot container. The nine-slot container reports width 9 and height 1.
