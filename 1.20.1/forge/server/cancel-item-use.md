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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cancel-item-use.js`

```javascript
// Stop an item from being used.
let blocked = true
let calls = []
function check(e, key) {
	calls.push(key)
	if (blocked) e.cancel()
}
// Pass the event filter and callback.
ItemEvents.rightClicked('minecraft:apple', e => check(e, 'click'))
// Pass the event filter and callback.
ItemEvents.foodEaten('minecraft:apple', e => check(e, 'eat'))
// Pass the event filter and callback.
ItemEvents.entityInteracted('minecraft:wheat', e => check(e, 'feed'))
// Stop an item from being used.
BlockEvents.farmlandTrampled(e => check(e, 'soil'))
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)
	const hand = Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND
	// Pass the x, y and z coordinates.
	p.setPosition(0, 80, 0)
	event.server.runCommandSilent('gamerule mobGriefing true')
	function trial(cancel) {
		blocked = cancel

		p.foodData.foodLevel = 10
		// Pass the hand and item stack.
		p.setItemInHand(hand, Item.of('minecraft:apple', 2))
		// Stop an item from being used.
		p.gameMode.useItem(p, l, p.mainHandItem, hand)
		const using = p.isUsingItem()
		// Stop an item from being used.
		p.mainHandItem.finishUsingItem(l, p)
		p.stopUsingItem()
		const food = [using, p.foodData.foodLevel, p.mainHandItem.count]
		const cow = l.createEntity('minecraft:cow')
		// Pass the x, y and z coordinates.
		cow.setPosition(1, 80, 0)
		cow.spawn()
		// Pass the hand and item stack.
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
			'CORE1201 trial ' +
				food
					// Stop an item from being used.
					.concat([cow.isInLove(), p.mainHandItem.count, l.getBlock(0, 79, 0).id])
					.join('/') +
				' END'
		)

		cow.discard()
	}
	trial(true)
	trial(false)
	console.info('CORE1201 calls ' + calls.join('/') + ' END')
})
```

## What it does

Cancel ItemEvents.rightClicked to prevent the player from starting to eat an apple. The same player began eating when the handler allowed it.
