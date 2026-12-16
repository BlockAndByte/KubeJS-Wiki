---
layout: wiki
title: "Simulate removing an item"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Store the inventory result in inv.
	const inv = block.getInventory()
	if (!inv.isEmpty()) return
	inv.insertItem(0, Item.of('minecraft:stick', 3), false)
	// Store the extract item result in before.
	const before = inv.extractItem(0, 1, true)
	// Store the count result in count.
	const count = inv.count()
	// Store the extract item result in removed.
	const removed = inv.extractItem(0, 1, false)
	// Store the count result in after.
	const after = inv.count()
	inv.extractItem(0, 2, false)
	console.info(
		'inventory-extract ' +
			(before.getCount() +
				' / ' +
				count +
				' / ' +
				removed.getCount() +
				' / ' +
				after +
				' / ' +
				inv.isEmpty())
	)
})
```

## What it does

Starts with an empty barrel and inserts three sticks. Simulating extraction returns one stick but leaves three. The actual extraction leaves two, which the script removes at the end.

Requesting 90 from a player slot containing 64 returned 64. Simulation preserved the stack, while committing emptied the slot. Extracting again returned an empty stack.

## Issues

> Direct `setStackInSlot` calls threw an error on the tested barrel handler. Use `insertItem` and `extractItem` here.
