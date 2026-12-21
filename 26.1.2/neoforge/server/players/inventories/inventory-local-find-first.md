---
title: Find the first occupied slot
topic_id: core.server.inventory-local-find-first
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-find-first.example
section: Server scripts
related:
  - core.server.inventory-local-find-match
  - core.server.inventory-container
  - core.server.player-give
  - core.server.player-give-hand
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.find()` returns the first occupied slot index, counting from zero.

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
	console.info('inventory-local-find-first ' + inventory.find())
})
```

## What it does

This example uses a temporary nine-slot container. The first occupied slot is index 2.
