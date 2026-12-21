---
title: Read the slot limit
topic_id: core.server.inventory-local-limit
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-limit.example
section: Server scripts
related:
  - core.server.inventory-local-dimensions
  - core.server.player-grid
  - core.server.player-slot
  - core.server.player-equipment
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.getSlotLimit(index)` reports the slot limit. The item can have a lower stack limit.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.getSlotLimit(2)`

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
	console.info('inventory-local-limit ' + inventory.getSlotLimit(2))
})
```

## What it does

This example uses a temporary nine-slot container. This slot reports a container limit of 99. Individual items can have lower stack limits.
