---
title: "Access the main inventory through a wrapper"
topic_id: core.server.main-inventory-view
kind: guide
folders:
  - server_scripts
examples:
  - core.server.main-inventory-view.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/main-inventory-view.js`

Start with an empty Forge test player inventory. This excerpt leaves the inserted sticks in place. Use one example per fresh run.

## Syntax

`new Main(inv)` wraps a player inventory for the Forge item handler calls.

## Example

```javascript
// Access the main inventory through a wrapper.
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
					// Access the main inventory through a wrapper.
					U.canItemStacksStack(stick, stick.copy()),
					// Access the main inventory through a wrapper.
					U.canItemStacksStack(stick, marked),
					// Access the main inventory through a wrapper.
					U.canItemStacksStack(hoe, hoe.copy()),
					// Access the main inventory through a wrapper.
					U.canItemStacksStackRelaxed(hoe, hoe.copy()),
					// Access the main inventory through a wrapper.
					U.canItemStacksStackRelaxed(stick, stick.copy())
				].join('/')
		)
		// Access the main inventory through a wrapper.
		U.giveItemToPlayer(player, Item.of('62x minecraft:stick'), 4)
		// Access the main inventory through a wrapper.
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
		// Access the main inventory through a wrapper.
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

The Java helper classes are in `dev.latvian.mods.kubejs.item`. A `PlayerMainInvWrapper` constructed with the player's inventory exposed 36 slots. Its `inventoryPlayer` property returned the original inventory.
