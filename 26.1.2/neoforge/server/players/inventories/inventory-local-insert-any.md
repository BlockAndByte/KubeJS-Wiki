---
title: Insert without choosing a slot
topic_id: core.server.inventory-local-insert-any
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-local-insert-any.example
section: Server scripts
related:
  - core.server.player-give
  - core.server.player-give-hand
  - core.server.inventory-check
  - core.server.player-listener
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`inventory.insertItem(stack, false)` tries available slots and returns the remainder.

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
	// Stack, simulate only.
	const rest = inventory.insertItem(Item.of('minecraft:diamond'), false)
	console.info(
		'inventory-local-insert-any ' +
			(rest.empty + ' / ' + inventory.count('minecraft:diamond'))
	)
})
```

## What it does

This example uses a temporary nine-slot container. The insertion leaves no remainder and increases the diamond count to four.

The player inventory overload visited slots in order. It filled a stack of 63 sticks, skipped apples, then placed the other four sticks in the first empty slot. A later stack of 60 stayed unchanged.
