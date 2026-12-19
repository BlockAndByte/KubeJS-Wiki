---
title: "Give items to a preferred slot"
topic_id: core.server.preferred-slot
kind: guide
folders:
  - server_scripts
examples:
  - core.server.preferred-slot.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/preferred-slot.js`

```javascript
// Give items to a preferred slot.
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
					// Give items to a preferred slot.
					U.canItemStacksStack(stick, stick.copy()),
					// Give items to a preferred slot.
					U.canItemStacksStack(stick, marked),
					// Give items to a preferred slot.
					U.canItemStacksStack(hoe, hoe.copy()),
					// Give items to a preferred slot.
					U.canItemStacksStackRelaxed(hoe, hoe.copy()),
					// Give items to a preferred slot.
					U.canItemStacksStackRelaxed(stick, stick.copy())
				].join('/') +
				' END'
		)
		// Give items to a preferred slot.
		U.giveItemToPlayer(player, Item.of('62x minecraft:stick'), 4)
		// Give items to a preferred slot.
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
		// Give items to a preferred slot.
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

The Java helper classes are in `dev.latvian.mods.kubejs.item`. `giveItemToPlayer(player, stack, 4)` placed 62 sticks in slot 4 of an empty player inventory.
