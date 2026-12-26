---
title: Simulate inserting a stack
topic_id: core.server.inventory-insert
kind: guide
folders:
  - server_scripts
examples:
  - core.server.inventory-insert.example
section: Server scripts
related:
  - core.server.player-slot
  - core.server.player-equipment
  - core.server.inventory-extract
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Use a spare, empty barrel and right-click it with your main hand. Read the result in the server log.

## Syntax

`inv.insertItem(index, stack, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Slot to inspect or change, starting at zero. |
| `stack` | `Item.of('minecraft:stick', 3)` | Item stack to use. |
| `simulate` | `true` | When true, calculate the result without applying the change. |

`inv.insertItem(stack, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:stick', 3)` | Item stack to use. |
| `simulate` | `false` | When true, calculate the result without applying the change. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:barrel'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`inv.getStackInSlot(value).getCount()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `0` | Index of the slot to inspect. |

`inv.insertItem(index, stack, simulate)` returns the remainder. Pass `false` to apply the insertion.

`inv.getStackInSlot(0)` Store the count result in count.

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
	const rest = inv.insertItem(0, Item.of('minecraft:stick', 3), true)
	// Store the is empty result in empty.
	const empty = inv.empty
	// inv.insertItem: stack, simulate only. Item.of: item, count.
	const left = inv.insertItem(Item.of('minecraft:stick', 3), false)
	// Count the items in the first slot.
	const count = inv.getStackInSlot(0).getCount()
	// Index, amount, simulate only.
	inv.extractItem(0, 3, false)
	console.info(
		'inventory-insert ' +
			(rest.empty +
				' / ' +
				empty +
				' / ' +
				left.empty +
				' / ' +
				count +
				' / ' +
				inv.empty)
	)
})
```

## What it does

Right-click a spare empty barrel. The simulated insertion returned no remainder and left the barrel empty. The real insertion put three sticks in slot zero. The example removed them again.

In a player slot holding 62 sticks, inserting five returned three. Simulation left 62 in place and committing filled the stack to 64. The same slot rejected apples and sticks carrying different custom data.

## Issues

> Calling `clear` with a stick filter on this barrel handler attempted to access slot 27. Its last valid slot is 26. The example uses `extractItem` on slot zero instead.
