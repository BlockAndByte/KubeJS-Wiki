---
title: Count a single item type
topic_id: core.server.inventory-local-count-items
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-count-items.example
section: Server scripts
related:
  - core.server.inventory-local-clear-all
  - core.server.inventory-local-clear-match
  - core.server.inventory-local-count-all
  - core.server.inventory-count
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.count(ingredient)` totals individual items in matching stacks.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.count('minecraft:diamond')`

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
	console.info('inventory-local-count-items ' + inventory.count('minecraft:diamond'))
})
```

## What it does

This example uses a temporary nine-slot container. Only the three diamonds count.
