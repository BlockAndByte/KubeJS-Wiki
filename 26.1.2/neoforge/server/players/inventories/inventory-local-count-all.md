---
title: Count all items in a container
topic_id: core.server.inventory-local-count-all
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-count-all.example
section: Server scripts
related:
  - core.server.inventory-local-clear-match
  - core.server.inventory-local-count-items
  - core.server.inventory-count
  - core.server.inventory-local-occupied
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.count()` adds the sizes of all stacks.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.count()`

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
	console.info('inventory-local-count-all ' + inventory.count())
})
```

## What it does

This example uses a temporary nine-slot container. The three diamonds and one stick give a total count of 4.
