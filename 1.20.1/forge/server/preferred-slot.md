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

`kubejs/server_scripts/preferred-slot.js`

Start with an empty Forge test player inventory. This excerpt leaves the inserted sticks in place. Use one example per fresh run.

## Syntax

`U.giveItemToPlayer(player, stack, index)` takes the preferred inventory index last. Here slot 4 is the fifth slot.

## Example

```javascript
// Give items to a preferred slot.
ServerEvents.loaded(event => {
	// Load the inventory helpers.
	const U = Java.loadClass('dev.latvian.mods.kubejs.item.ItemHandlerUtils')
	// Load the main inventory wrapper.
	const Main = Java.loadClass('dev.latvian.mods.kubejs.item.PlayerMainInvWrapper')
	// Create a Forge test player.
	const player = Java.loadClass(
		'net.minecraftforge.common.util.FakePlayerFactory'
	).getMinecraft(event.server.overworld())
	// Read its inventory.
	const inv = player.getInventory()

	try {
		// Wrap the main slots.
		const view = new Main(inv)
		// Prepare a stackable item.
		const stick = Item.of('minecraft:stick')
		// Compare with an unstackable tool.
		const hoe = Item.of('minecraft:diamond_hoe')
		// The first argument identifies the item. The second supplies its NBT.
		const marked = Item.of('minecraft:stick', { test: 1 })
		console.info(
			'match ' +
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
				].join('/')
		)
		// Give items to a preferred slot.
		U.giveItemToPlayer(player, Item.of('62x minecraft:stick'), 4)
		// Give items to a preferred slot.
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
		// Give items to a preferred slot.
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

The Java helper classes are in `dev.latvian.mods.kubejs.item`. `giveItemToPlayer(player, stack, 4)` placed 62 sticks in slot 4 of an empty player inventory.
