---
title: "Compare stacks for insertion"
topic_id: core.server.can-stack-relaxed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.can-stack-relaxed.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/can-stack-relaxed.js`

```javascript
// Compare stacks for insertion.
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
		// Pass the item and NBT.
		const marked = Item.of('minecraft:stick', { test: 1 })
		console.info(
			'CORE1201 match ' +
				[
					// Compare stacks for insertion.
					U.canItemStacksStack(stick, stick.copy()),
					// Compare stacks for insertion.
					U.canItemStacksStack(stick, marked),
					// Compare stacks for insertion.
					U.canItemStacksStack(hoe, hoe.copy()),
					// Compare stacks for insertion.
					U.canItemStacksStackRelaxed(hoe, hoe.copy()),
					// Compare stacks for insertion.
					U.canItemStacksStackRelaxed(stick, stick.copy())
				].join('/') +
				' END'
		)
		// Compare stacks for insertion.
		U.giveItemToPlayer(player, Item.of('62x minecraft:stick'), 4)
		// Compare stacks for insertion.
		const result = U.insertItemStacked(view, Item.of('4x minecraft:stick'), true)
		console.info(
			'CORE1201 simulated ' +
				[
					view.inventoryPlayer === inv,
					view.slots,
					inv.getItem(4).count,
					inv.getItem(0).count,
					result.isEmpty()
				].join('/') +
				' END'
		)
		// Compare stacks for insertion.
		const leftover = U.insertItemStacked(view, Item.of('4x minecraft:stick'), false)
		console.info(
			'CORE1201 actual ' +
				[inv.getItem(4).count, inv.getItem(0).count, leftover.isEmpty()].join('/') +
				' END'
		)
	} finally {
	}
})
```

## What it does

The Java helper classes are in `dev.latvian.mods.kubejs.item`. `canItemStacksStack()` matched identical sticks and rejected a stick with different NBT. It also matched two identical diamond hoes. The relaxed variant `canItemStacksStackRelaxed()` rejected the unstackable hoes and accepted matching sticks.
