---
title: "Cancel block placement"
topic_id: core.server.cancel-block-place
kind: guide
folders:
  - server_scripts
examples:
  - core.server.cancel-block-place.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/cancel-block-place.js`

```javascript
// Cancel block placement.
let modeName = ''
let calls = []
// The first argument selects the block. The function handles matching events.
BlockEvents.placed('minecraft:oak_planks', event => {
	calls.push('placed')
	if (modeName === 'place') event.cancel()
})
// The first argument selects the block. The function handles matching events.
BlockEvents.broken('minecraft:oak_planks', event => {
	calls.push('broken')
	if (modeName === 'break') event.cancel()
})
// The first argument selects the block. The function handles matching events.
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
	// Cancel block placement.
	const base = l.getBlock(0, 79, 0)
	base.set('minecraft:stone')
	base.up.set('minecraft:air')

	// Move to the given X, Y and Z coordinates. Y sets the height.
	p.setPosition(2, 80, 0)
	// Select the hand and give it the specified stack.
	p.setItemInHand(Hand, Item.of('minecraft:oak_planks', 3))
	function place(name) {
		modeName = name
		// Cancel block placement.
		p.gameMode.useItemOn(
			p,
			l,
			p.mainHandItem,
			Hand,
			// Cancel block placement.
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
		'place ' +
			[place('click'), place('place'), place('allow')].join('/')
	)
	console.info('break ' + [destroy('break'), destroy('allow')].join('/'))
	console.info('callbacks ' + calls.join(','))
})
```

## What it does

Canceling BlockEvents.placed for oak planks restored air above the stone and kept all three planks in hand. Allowing placement used one plank.
