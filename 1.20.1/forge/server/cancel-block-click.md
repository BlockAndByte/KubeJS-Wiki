---
title: "Prevent placement on a clicked block"
topic_id: core.server.cancel-block-click
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-block-click.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/cancel-block-click.js`

```javascript
// Prevent placement on a clicked block.
let modeName = ''
let calls = []
// Pass the event filter and callback.
BlockEvents.placed('minecraft:oak_planks', event => {
	calls.push('placed')
	if (modeName === 'place') event.cancel()
})
// Pass the event filter and callback.
BlockEvents.broken('minecraft:oak_planks', event => {
	calls.push('broken')
	if (modeName === 'break') event.cancel()
})
// Pass the event filter and callback.
BlockEvents.rightClicked('minecraft:stone', event => {
	calls.push('click')
	if (modeName === 'click') event.cancel()
})
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)
	const Hand = Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND
	const Dir = Java.loadClass('net.minecraft.core.Direction')
	const Hit = Java.loadClass('net.minecraft.world.phys.BlockHitResult')
	// Prevent placement on a clicked block.
	const base = l.getBlock(0, 79, 0)
	base.set('minecraft:stone')
	base.up.set('minecraft:air')

	// Pass the x, y and z coordinates.
	p.setPosition(2, 80, 0)
	// Pass the hand and item stack.
	p.setItemInHand(Hand, Item.of('minecraft:oak_planks', 3))
	function place(name) {
		modeName = name
		// Prevent placement on a clicked block.
		p.gameMode.useItemOn(
			p,
			l,
			p.mainHandItem,
			Hand,
			// Prevent placement on a clicked block.
			new Hit(new Vec3d(0.5, 80, 0.5), Dir.UP, base.pos, false)
		)
		return [base.up.id, p.mainHandItem.count].join(':')
	}
	function destroy(name) {
		modeName = name
		const success = p.gameMode.destroyBlock(base.up.pos)
		return [success, base.up.id].join(':')
	}
	console.info(
		'CORE1201 place ' +
			[place('click'), place('place'), place('allow')].join('/') +
			' END'
	)
	console.info('CORE1201 break ' + [destroy('break'), destroy('allow')].join('/') + ' END')
	console.info('CORE1201 callbacks ' + calls.join(',') + ' END')
})
```

## What it does

Canceling BlockEvents.rightClicked on stone stopped placement before the planks reached BlockEvents.placed. The player kept the stack.
