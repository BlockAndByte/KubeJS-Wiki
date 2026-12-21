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

`kubejs/server_scripts/can-stack-relaxed.js`

Start with an empty Forge test player inventory. This excerpt leaves the inserted sticks in place. Use one example per fresh run.

## Syntax

`U.canItemStacksStackRelaxed(first, second)` checks the pair with the relaxed helper. The unstackable hoes failed this check.

## Example

```javascript
// Compare stacks for insertion.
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
				].join('/')
		)
		// Compare stacks for insertion.
		U.giveItemToPlayer(player, Item.of('62x minecraft:stick'), 4)
		// Compare stacks for insertion.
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
		// Compare stacks for insertion.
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

The Java helper classes are in `dev.latvian.mods.kubejs.item`. `canItemStacksStack()` matched identical sticks and rejected a stick with different NBT. It also matched two identical diamond hoes. The relaxed variant `canItemStacksStackRelaxed()` rejected the unstackable hoes and accepted matching sticks.
