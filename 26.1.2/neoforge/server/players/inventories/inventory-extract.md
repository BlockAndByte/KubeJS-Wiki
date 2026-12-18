---
title: Simulate removing an item
topic_id: core.server.inventory-extract
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-extract.example
section: Server scripts
related:
  - core.server.player-equipment
  - core.server.inventory-insert
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the inventory result in inv.
	const inv = block.inventory
	if (!inv.empty) return
	// inv.insertItem: index, stack, simulate only. Item.of: item, count.
	inv.insertItem(0, Item.of('minecraft:stick', 3), false)
	// Store the extract item result in before.
	// Index, amount, simulate only.
	const before = inv.extractItem(0, 1, true)
	// Store the count result in count.
	const count = inv.count()
	// Store the extract item result in removed.
	// Index, amount, simulate only.
	const removed = inv.extractItem(0, 1, false)
	// Store the count result in after.
	const after = inv.count()
	// Index, amount, simulate only.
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
				inv.empty)
	)
})
```

## What it does

Starts with an empty barrel and inserts three sticks. Simulating extraction returns one stick but leaves three. The actual extraction leaves two, which the script removes at the end.

Requesting 90 from a player slot containing 64 returned 64. Simulation preserved the stack, while committing emptied the slot. Extracting again returned an empty stack.

## Issues

> Direct `setStackInSlot` calls threw an error on the tested barrel handler. Use `insertItem` and `extractItem` here.
