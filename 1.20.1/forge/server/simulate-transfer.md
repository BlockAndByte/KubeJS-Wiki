---
title: "Simulate an inventory transfer"
topic_id: core.server.simulate-transfer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.simulate-transfer.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/simulate-transfer.js`

Reserve (0, 80, 0) in the Overworld. This script replaces the block there on server load.

## Syntax

`inv.insertItem(index, stack, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `1` | Slot to inspect or change, starting at zero. |
| `stack` | `Item.of('minecraft:stick', 12)` | Item stack to use. |
| `simulate` | `true` | When true, calculate the result without applying the change. |

`inv.insertItem(stack, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stack` | `Item.of('minecraft:flint', 3)` | Item stack to use. |
| `simulate` | `false` | When true, calculate the result without applying the change. |

`inv.extractItem(index, amount, simulate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `1` | Slot to inspect or change, starting at zero. |
| `amount` | `4` | Maximum number of items requested from the slot. |
| `simulate` | `true` | When true, calculate the result without applying the change. |

`inv.insertItem(index, stack, simulate)` and `inv.extractItem(index, amount, simulate)` preview transfers when the last argument is true.

## Example

```javascript
// Simulate an inventory transfer.
ServerEvents.loaded(event => {
	// Simulate an inventory transfer.
	const b = event.server.overworld().getBlock(0, 80, 0)
	b.set('minecraft:chest')
	// Read the new chest inventory.
	const inv = b.inventory
	// Simulate inserting the stack in slot 1 using the item ID and count. The final flag controls simulation.
	const sim = inv.insertItem(1, Item.of('minecraft:stick', 12), true)
	// Check the simulation left it empty.
	const empty = inv.isEmpty()
	// Insert the stack in slot 1 using the item ID and count. The final flag controls simulation.
	const remain = inv.insertItem(1, Item.of('minecraft:stick', 12), false)
	// Insert the stack using the item ID and count. The final flag controls simulation.
	inv.insertItem(Item.of('minecraft:flint', 3), false)
	// Simulate an inventory transfer.
	const sample = inv.extractItem(1, 4, true)
	// Read the count before actual removal.
	const before = inv.getStackInSlot(1).count
	// Simulate an inventory transfer.
	const taken = inv.extractItem(1, 4, false)
	function attempt(fn) {
		try {
			fn()
			return 'no error'
		} catch (e) {
			return String(e).includes('27')
		}
	}
	// Catch the unfiltered clear error.
	const plain = attempt(() => inv.clear())
	// Repeat with a flint filter.
	const filtered = attempt(() => inv.clear('minecraft:flint'))
	// Count all items.
	const count = inv.count()
	// Locate the sticks.
	const found = inv.find('minecraft:stick')
	// Count individual sticks.
	const amount = inv.count('minecraft:stick')
	// Count occupied slots.
	const used = inv.countNonEmpty()
	// Count returned stacks.
	const stacks = inv.getAllItems().size()
	// Count slots containing sticks.
	const matched = inv.countNonEmpty('minecraft:stick')
	// Simulate an inventory transfer.
	for (let i = inv.slots - 1; i >= 0; i--) inv.setStackInSlot(i, Item.empty)
	console.info(
		'limits ' +
			[
				inv.slots,
				inv.width,
				inv.height,
				inv.getSlotLimit(1),
				// Simulate an inventory transfer.
				inv.isItemValid(1, Item.of('minecraft:stick'))
			].join('/')
	)
	console.info(
		'simulation ' +
			[empty, sim.isEmpty(), remain.isEmpty(), sample.count, before, taken.count].join(
				'/'
			)
	)
	console.info(
		'count ' + [count, found, amount, used, stacks, matched].join('/')
	)
	console.info(
		'clear ' + [plain, filtered, inv.isEmpty(), inv.find()].join('/')
	)
})
```

## What it does

Passing true to the simulation parameter left an empty chest unchanged during insertion. Simulating extraction of four from a stack of 12 returned four while the stored stack stayed at 12. Passing false removed four. The two-argument form `inv.insertItem(stack, true)` checks the entire inventory. With space for two sticks, offering four returned two leftovers and left the original 62 in place. Passing `false` filled the stack to 64 and returned the same two leftovers.
