---
title: Clear all slots
topic_id: core.server.inventory-local-clear-all
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-clear-all.example
section: Server scripts
related:
  - core.server.inventory-local-validate
  - core.server.check-slot-permissions
  - core.server.inventory-local-clear-match
  - core.server.inventory-local-count-items
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.clear()` empties every slot.

`ServerEvents.loaded(callback)`

Runs when the server finishes loading.

`inventory.clear()`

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
	inventory.clear()
	console.info('inventory-local-clear-all ' + inventory.empty)
})
```

## What it does

This example uses a temporary nine-slot container. After clearing all slots the empty check returns `true`.
