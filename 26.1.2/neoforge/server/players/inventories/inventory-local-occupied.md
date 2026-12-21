---
title: Count occupied slots
topic_id: core.server.inventory-local-occupied
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-occupied.example
section: Server scripts
related:
  - core.server.inventory-local-count-all
  - core.server.inventory-count
  - core.server.inventory-local-occupied-match
  - core.server.player-hands
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.countNonEmpty()` counts occupied slots regardless of stack size.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.countNonEmpty()`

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
	console.info('inventory-local-occupied ' + inventory.countNonEmpty())
})
```

## What it does

This example uses a temporary nine-slot container. Two slots are occupied even though the container holds four items.
