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

## Syntax

`inv.extractItem(index, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Slot to inspect or change, starting at zero. |
| `amount` | `1` | Maximum number of items requested from the slot. |
| `simulate` | `true` | When true, calculate the result without applying the change. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`Item.of(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item or stack to use. |
| `count` | `3` | Number of items in the new stack. |

`inv.extractItem(index, amount, simulate)` previews removal with `true` and removes items with `false`.

`inv.insertItem(0, Item.of('minecraft:stick', 3), false)` inv.insertItem: index, stack, simulate only. Item.of: item, count.

## Example

```javascript
// Match minecraft:barrel, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:barrel', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Read the clicked block inventory.
	const inv = block.inventory
	if (!inv.empty) return
	// inv.insertItem: index, stack, simulate only. Item.of: item, count.
	inv.insertItem(0, Item.of('minecraft:stick', 3), false)
	// Preview removing one stick.
	// Index, amount, simulate only.
	const before = inv.extractItem(0, 1, true)
	// Count items across the inventory.
	const count = inv.count()
	// Remove one stick for real.
	// Index, amount, simulate only.
	const removed = inv.extractItem(0, 1, false)
	// Count items across the inventory.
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
