---
title: "Find a slot"
topic_id: core.server.find-slot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-slot.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/find-slot.js`

Reserve (0, 80, 0) in the Overworld. This script replaces the block there on server load.

## Syntax

`inv.find(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:stick'` | Match this ingredient when searching the grid. |

`inv.find()`

`inv.find(ingredient)` returns a matching slot index. Indices start at zero.

## Example

```javascript
// Find a slot.
ServerEvents.loaded(event => {
	// Find a slot.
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
	// Find a slot.
	const sample = inv.extractItem(1, 4, true)
	// Read the count before actual removal.
	const before = inv.getStackInSlot(1).count
	// Find a slot.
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
	// Find a slot.
	for (let i = inv.slots - 1; i >= 0; i--) inv.setStackInSlot(i, Item.empty)
	console.info(
		'limits ' +
			[
				inv.slots,
				inv.width,
				inv.height,
				inv.getSlotLimit(1),
				// Find a slot.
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

The stick stack was in slot one. Filtering `inv.find` by the stick ID returned one. After emptying the chest, the no-argument form returned -1. With sticks in slot 4 and stone in slot 6, `inv.find()` returned 4, `inv.find('minecraft:stone')` returned 6 and a search for diamonds returned `-1`.
