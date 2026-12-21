---
title: "Prevent an animal from being fed"
topic_id: core.server.cancel-feeding
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-feeding.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

`kubejs/server_scripts/cancel-feeding.js`

This changes `mobGriefing` to true and replaces the block at (0, 79, 0). The first trial cancels interactions and the second allows them.

## Syntax

`ItemEvents.entityInteracted(item, callback)` intercepts feeding with wheat. Compare the cow state and item count in both trials.

## Example

```javascript
// Prevent an animal from being fed.
let blocked = true
let calls = []
function check(e, key) {
	calls.push(key)
	if (blocked) e.cancel()
}
// The first argument selects the item. The function handles matching events.
ItemEvents.rightClicked('minecraft:apple', e => check(e, 'click'))
// The first argument selects the item. The function handles matching events.
ItemEvents.foodEaten('minecraft:apple', e => check(e, 'eat'))
// The first argument selects the item. The function handles matching events.
ItemEvents.entityInteracted('minecraft:wheat', e => check(e, 'feed'))
// Prevent an animal from being fed.
BlockEvents.farmlandTrampled(e => check(e, 'soil'))
// Compare canceled and allowed interactions.
ServerEvents.loaded(event => {
	// Use the Overworld.
	const l = event.server.overworld()
	// Get the Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)
	// Choose the main hand.
	const hand = Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND
	// Move to the given X, Y and Z coordinates. Y sets the height.
	p.setPosition(0, 80, 0)
	event.server.runCommandSilent('gamerule mobGriefing true')
	function trial(cancel) {
		blocked = cancel

		p.foodData.foodLevel = 10
		// Select the hand and give it the specified stack.
		p.setItemInHand(hand, Item.of('minecraft:apple', 2))
		// Prevent an animal from being fed.
		p.gameMode.useItem(p, l, p.mainHandItem, hand)
		// Check whether apple use started.
		const using = p.isUsingItem()
		// Prevent an animal from being fed.
		p.mainHandItem.finishUsingItem(l, p)
		p.stopUsingItem()
		// Record hunger and stack size after forced completion.
		const food = [using, p.foodData.foodLevel, p.mainHandItem.count]
		// Create a cow for the wheat check.
		const cow = l.createEntity('minecraft:cow')
		// Move to the given X, Y and Z coordinates. Y sets the height.
		cow.setPosition(1, 80, 0)
		cow.spawn()
		// Select the hand and give it the specified stack.
		p.setItemInHand(hand, Item.of('minecraft:wheat', 2))
		// Prevent an animal from being fed.
		p.interactOn(cow, hand)
		// Prevent an animal from being fed.
		const soil = l.getBlock(0, 79, 0)
		soil.set('minecraft:dirt')
		soil.set('minecraft:farmland')
		// Read the farmland state.
		const state = l.getBlockState(soil.pos)
		// Prevent an animal from being fed.
		state.block.fallOn(l, state, soil.pos, p, 5)
		console.info(
			'trial ' +
				food
					// Prevent an animal from being fed.
					.concat([cow.isInLove(), p.mainHandItem.count, l.getBlock(0, 79, 0).id])
					.join('/')
		)

		cow.discard()
	}
	trial(true)
	trial(false)
	console.info('calls ' + calls.join('/'))
})
```

## What it does

Canceling ItemEvents.entityInteracted for wheat left both pieces in hand and kept the cow out of love mode. Allowing the interaction used one wheat and put the cow in love mode.
