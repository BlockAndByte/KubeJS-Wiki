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

```javascript
// Simulate an inventory transfer.
ServerEvents.loaded(event => {
	// Simulate an inventory transfer.
	const b = event.server.overworld().getBlock(0, 80, 0)
	b.set('minecraft:chest')
	const inv = b.inventory
	// Simulate inserting the stack in slot 1 using the item ID and count. The final flag controls simulation.
	const sim = inv.insertItem(1, Item.of('minecraft:stick', 12), true)
	const empty = inv.isEmpty()
	// Insert the stack in slot 1 using the item ID and count. The final flag controls simulation.
	const remain = inv.insertItem(1, Item.of('minecraft:stick', 12), false)
	// Insert the stack using the item ID and count. The final flag controls simulation.
	inv.insertItem(Item.of('minecraft:flint', 3), false)
	// Simulate an inventory transfer.
	const sample = inv.extractItem(1, 4, true)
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
	const plain = attempt(() => inv.clear())
	const filtered = attempt(() => inv.clear('minecraft:flint'))
	const count = inv.count()
	const found = inv.find('minecraft:stick')
	const amount = inv.count('minecraft:stick')
	const used = inv.countNonEmpty()
	const stacks = inv.getAllItems().size()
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
