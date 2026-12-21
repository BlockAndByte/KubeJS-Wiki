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

`kubejs/server_scripts/cancel-block-click.js`

## Syntax

`BlockEvents.rightClicked(id, callback)` targets the supporting stone before plank placement.

## Example

```javascript
// Prevent placement on a clicked block.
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
// Run cancellation and comparison trials after loading.
ServerEvents.loaded(event => {
	// Use the Overworld.
	const l = event.server.overworld()
	// Get the Forge test player.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		l
	)
	// Choose the main hand.
	const Hand = Java.loadClass('net.minecraft.world.InteractionHand').MAIN_HAND
	// Load the block directions.
	const Dir = Java.loadClass('net.minecraft.core.Direction')
	// Load the targeted block hit type.
	const Hit = Java.loadClass('net.minecraft.world.phys.BlockHitResult')
	// Prevent placement on a clicked block.
	const base = l.getBlock(0, 79, 0)
	base.set('minecraft:stone')
	base.up.set('minecraft:air')

	// Move to the given X, Y and Z coordinates. Y sets the height.
	p.setPosition(2, 80, 0)
	// Select the hand and give it the specified stack.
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
		// Record whether breaking succeeded.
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

Canceling BlockEvents.rightClicked on stone stopped placement before the planks reached BlockEvents.placed. The player kept the stack.
