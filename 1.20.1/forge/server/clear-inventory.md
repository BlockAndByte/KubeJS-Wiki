---
title: "Clear a chest inventory"
topic_id: core.server.clear-inventory
kind: guide
folders:
  - server_scripts
examples:
  - core.server.clear-inventory.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/clear-inventory.js`

Reserve (0, 80, 0) in the Overworld. This script replaces the block there on server load.

## Syntax

`inv.setStackInSlot(slot, stack)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `slot` | `i` | Slot whose contents are replaced. |
| `stack` | `Item.empty` | Item stack to use. |

`inv.setStackInSlot(index, Item.empty)` clears one valid slot. The loop begins at `inv.slots - 1` to avoid the invalid upper index.

## Example

```javascript
// Clear a chest inventory.
ServerEvents.loaded(event => {
	// Clear a chest inventory.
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
	// Clear a chest inventory.
	const sample = inv.extractItem(1, 4, true)
	// Read the count before actual removal.
	const before = inv.getStackInSlot(1).count
	// Clear a chest inventory.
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
	// Clear a chest inventory.
	for (let i = inv.slots - 1; i >= 0; i--) inv.setStackInSlot(i, Item.empty)
	console.info(
		'limits ' +
			[
				inv.slots,
				inv.width,
				inv.height,
				inv.getSlotLimit(1),
				// Clear a chest inventory.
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

On a single chest, setting each valid slot to `Item.empty` left the inventory empty. Start at `inv.slots - 1` and include slot zero.

## Issues

> Both `inv.clear()` and `inv.clear('minecraft:flint')` raised an out-of-bounds error. The loop in this build starts at slot 27 for a chest with slots 0 through 26.
