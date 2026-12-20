---
title: "Fill matching stacks before empty slots"
topic_id: core.server.insert-stacked
kind: guide
folders:
  - server_scripts
examples:
  - core.server.insert-stacked.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/insert-stacked.js`

```javascript
// Fill matching stacks before empty slots.
ServerEvents.loaded(event => {
	const U = Java.loadClass('dev.latvian.mods.kubejs.item.ItemHandlerUtils')
	const Main = Java.loadClass('dev.latvian.mods.kubejs.item.PlayerMainInvWrapper')
	const player = Java.loadClass(
		'net.minecraftforge.common.util.FakePlayerFactory'
	).getMinecraft(event.server.overworld())
	const inv = player.getInventory()

	try {
		const view = new Main(inv)
		const stick = Item.of('minecraft:stick')
		const hoe = Item.of('minecraft:diamond_hoe')
		// The first argument identifies the item. The second supplies its NBT.
		const marked = Item.of('minecraft:stick', { test: 1 })
		console.info(
			'match ' +
				[
					// Fill matching stacks before empty slots.
					U.canItemStacksStack(stick, stick.copy()),
					// Fill matching stacks before empty slots.
					U.canItemStacksStack(stick, marked),
					// Fill matching stacks before empty slots.
					U.canItemStacksStack(hoe, hoe.copy()),
					// Fill matching stacks before empty slots.
					U.canItemStacksStackRelaxed(hoe, hoe.copy()),
					// Fill matching stacks before empty slots.
					U.canItemStacksStackRelaxed(stick, stick.copy())
				].join('/')
		)
		// Fill matching stacks before empty slots.
		U.giveItemToPlayer(player, Item.of('62x minecraft:stick'), 4)
		// Fill matching stacks before empty slots.
		const result = U.insertItemStacked(view, Item.of('4x minecraft:stick'), true)
		console.info(
			'simulated ' +
				[
					view.inventoryPlayer === inv,
					view.slots,
					inv.getItem(4).count,
					inv.getItem(0).count,
					result.isEmpty()
				].join('/')
		)
		// Fill matching stacks before empty slots.
		const leftover = U.insertItemStacked(view, Item.of('4x minecraft:stick'), false)
		console.info(
			'actual ' +
				[inv.getItem(4).count, inv.getItem(0).count, leftover.isEmpty()].join('/')
		)
	} finally {
	}
})
```

## What it does

The Java helper classes are in `dev.latvian.mods.kubejs.item`. `insertItemStacked(view, stack, true)` simulated inserting four sticks without changing the inventory. With false, it filled slot 4 from 62 to 64 and put two sticks in slot 0. Both calls returned an empty remainder.
