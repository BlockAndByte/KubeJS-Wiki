---
title: Read the container contents
topic_id: core.server.inventory-local-contents
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-contents.example
section: Server scripts
related:
  - core.server.player-cursor
  - core.server.player-inventory
  - core.server.inventory-local-dimensions
  - core.server.player-grid
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.allItems` lists occupied stacks. Its size counts stacks regardless of their item counts.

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
	console.info('inventory-local-contents ' + inventory.allItems.size())
})
```

## What it does

This example uses a temporary nine-slot container. The returned list contains two stacks, one per occupied slot.

On a player inventory, `getAllItems()` skipped empty slots. Clearing the returned list left the inventory alone, but changing a stack in that list changed the corresponding stack in the inventory. For a backup, save the slot index and a `stack.copy()` for each occupied slot.
