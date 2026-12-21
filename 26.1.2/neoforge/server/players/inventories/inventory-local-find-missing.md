---
title: Check for a missing item
topic_id: core.server.inventory-local-find-missing
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-find-missing.example
section: Server scripts
related:
  - core.server.player-snapshot
  - core.server.player-held
  - core.server.inventory-local-mutable
  - core.server.server-snapshots
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.find(ingredient)` returns `-1` on a miss. Check before using the result as a slot index.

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
	console.info('inventory-local-find-missing ' + inventory.find('minecraft:diamond_hoe'))
})
```

## What it does

This example uses a temporary nine-slot container. The diamond hoe is absent, so the result is `-1`.
