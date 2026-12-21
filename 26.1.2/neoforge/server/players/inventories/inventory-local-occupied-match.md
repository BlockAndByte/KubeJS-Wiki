---
title: Count slots containing an item
topic_id: core.server.inventory-local-occupied-match
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-occupied-match.example
section: Server scripts
related:
  - core.server.inventory-count
  - core.server.inventory-local-occupied
  - core.server.player-hands
  - core.server.inventory-local-find-match
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.countNonEmpty(ingredient)` counts matching slots. Three diamonds together count once.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.countNonEmpty('minecraft:diamond')`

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
	console.info('inventory-local-occupied-match ' + inventory.countNonEmpty('minecraft:diamond'))
})
```

## What it does

This example uses a temporary nine-slot container. The three diamonds occupy one matching slot.
