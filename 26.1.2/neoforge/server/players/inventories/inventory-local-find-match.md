---
title: Find a matching item slot
topic_id: core.server.inventory-local-find-match
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-find-match.example
section: Server scripts
related:
  - core.server.inventory-local-occupied-match
  - core.server.player-hands
  - core.server.inventory-container
  - core.server.inventory-local-find-first
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.find(ingredient)` gives the first matching slot index.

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
	console.info('inventory-local-find-match ' + inventory.find('minecraft:stick'))
})
```

## What it does

This example uses a temporary nine-slot container. The stick is in slot 5.
