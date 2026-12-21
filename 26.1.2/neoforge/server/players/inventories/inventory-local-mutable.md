---
title: Check if an inventory is mutable
topic_id: core.server.inventory-local-mutable
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-mutable.example
section: Server scripts
related:
  - core.server.player-held
  - core.server.inventory-local-find-missing
  - core.server.server-snapshots
  - core.server.inventory-local-validate
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.mutable` reports whether the inventory can be changed.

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
	console.info('inventory-local-mutable ' + inventory.mutable)
})
```

## What it does

This example uses a temporary nine-slot container. The container reports that its contents can be modified.
