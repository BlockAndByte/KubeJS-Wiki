---
title: "Count items and occupied slots"
topic_id: core.server.count-items
kind: guide
folders:
  - server_scripts
examples:
  - core.server.count-items.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/count-items.js`

Reserve (0, 80, 0) in the Overworld. This script replaces the block there on server load.

## Syntax

`inv.count()`

`inv.count(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:stick'` | Restricts the count to matching stacks. |

`inv.countNonEmpty()`

`inv.countNonEmpty(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:stick'` | Restricts the count to matching stacks. |

`inv.count(ingredient)` totals matching items. `countNonEmpty(ingredient)` counts the slots containing them.

## Example

```javascript
// Count items and occupied slots.
ServerEvents.loaded(event => {
	// Count items and occupied slots.
	let b = event.server.overworld().getBlock(0, 80, 0)
	b.set('minecraft:chest')
	// Read the new chest inventory.
	let inv = b.inventory
	// Simulate inserting the stack in slot 1 using the item ID and count. The final flag controls simulation.
	let sim = inv.insertItem(1, Item.of('minecraft:stick', 12), true)
	// Check the simulation left it empty.
	let empty = inv.isEmpty()
	// Insert the stack in slot 1 using the item ID and count. The final flag controls simulation.
	let remain = inv.insertItem(1, Item.of('minecraft:stick', 12), false)
	// Insert the stack using the item ID and count. The final flag controls simulation.
	inv.insertItem(Item.of('minecraft:flint', 3), false)
	// Count items and occupied slots.
	let sample = inv.extractItem(1, 4, true)
	// Read the count before actual removal.
	let before = inv.getStackInSlot(1).count
	// Count items and occupied slots.
	let taken = inv.extractItem(1, 4, false)
	function attempt(fn) {
		try {
			fn()
			return 'no error'
		} catch (e) {
			return String(e).includes('27')
		}
	}
	// Catch the unfiltered clear error.
	let plain = attempt(() => inv.clear())
	// Repeat with a flint filter.
	let filtered = attempt(() => inv.clear('minecraft:flint'))
	// Count all items.
	let count = inv.count()
	// Locate the sticks.
	let found = inv.find('minecraft:stick')
	// Count individual sticks.
	let amount = inv.count('minecraft:stick')
	// Count occupied slots.
	let used = inv.countNonEmpty()
	// Count returned stacks.
	let stacks = inv.getAllItems().size()
	// Count slots containing sticks.
	let matched = inv.countNonEmpty('minecraft:stick')
	// Count items and occupied slots.
	for (let i = inv.slots - 1; i >= 0; i--) inv.setStackInSlot(i, Item.empty)
	console.info(
		'limits ' +
			[
				inv.slots,
				inv.width,
				inv.height,
				inv.getSlotLimit(1),
				// Count items and occupied slots.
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

Eight sticks and three flints gave `inv.count()` equal to 11 and `inv.countNonEmpty()` equal to two. Filtering to sticks returned eight items in one slot.
