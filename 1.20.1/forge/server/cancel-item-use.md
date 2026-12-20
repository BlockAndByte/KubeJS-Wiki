---
title: "Stop an item from being used"
topic_id: core.server.cancel-item-use
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-item-use.example1
---

> Use an isolated test world. The test runs commands with the permissions of the command source.

Load this server script before opening the test world.

`kubejs/server_scripts/cancel-item-use.js`

```javascript
// Stop an item from being used.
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
// Stop an item from being used.
BlockEvents.farmlandTrampled(e => check(e, 'soil'))
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)
	const hand = Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND
	// Move to the given X, Y and Z coordinates. Y sets the height.
	p.setPosition(0, 80, 0)
	event.server.runCommandSilent('gamerule mobGriefing true')
	function trial(cancel) {
		blocked = cancel

		p.foodData.foodLevel = 10
		// Select the hand and give it the specified stack.
		p.setItemInHand(hand, Item.of('minecraft:apple', 2))
		// Stop an item from being used.
		p.gameMode.useItem(p, l, p.mainHandItem, hand)
		const using = p.isUsingItem()
		// Stop an item from being used.
		p.mainHandItem.finishUsingItem(l, p)
		p.stopUsingItem()
		const food = [using, p.foodData.foodLevel, p.mainHandItem.count]
		const cow = l.createEntity('minecraft:cow')
		// Move to the given X, Y and Z coordinates. Y sets the height.
		cow.setPosition(1, 80, 0)
		cow.spawn()
		// Select the hand and give it the specified stack.
		p.setItemInHand(hand, Item.of('minecraft:wheat', 2))
		// Stop an item from being used.
		p.interactOn(cow, hand)
		// Stop an item from being used.
		const soil = l.getBlock(0, 79, 0)
		soil.set('minecraft:dirt')
		soil.set('minecraft:farmland')
		const state = l.getBlockState(soil.pos)
		// Stop an item from being used.
		state.block.fallOn(l, state, soil.pos, p, 5)
		console.info(
			'trial ' +
				food
					// Stop an item from being used.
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

Cancel ItemEvents.rightClicked to prevent the player from starting to eat an apple. The same player began eating when the handler allowed it.
