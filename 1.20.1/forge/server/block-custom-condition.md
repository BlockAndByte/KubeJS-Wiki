---
title: "Check a custom block condition"
topic_id: core.server.block-custom-condition
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-custom-condition.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-custom-condition.js`

```javascript
// Check a custom block condition.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Check a custom block condition.
	const b = l.getBlock(0, 80, 0)
	// Check a custom block condition.
	b.set('minecraft:oak_log', { axis: 'x' })
	const plain = Block.id('minecraft:oak_log')
	// Check a custom block condition.
	const x = Block.id('minecraft:oak_log', { axis: 'x' })
	// Check a custom block condition.
	const y = Block.id('minecraft:oak_log', { axis: 'y' })
	const custom = Block.custom(
		block => block.id === 'minecraft:oak_log' && block.properties.axis === 'x'
	)
	console.info(
		'CORE1201 matches ' +
			[
				plain.check(b),
				x.check(b),
				y.check(b),
				custom.check(b),
				x.getBlockProperties().get(0).property().name
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 facing ' +
			[
				Block.facing.size(),
				Block.facing.get('north') === Direction.north,
				Block.facing.get('up') === Direction.up
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 state ' +
			[
				BlockStatePredicate.fromString('minecraft:oak_log[axis=x]').test(
					b.blockState
				),
				// Check a custom block condition.
				BlockStatePredicate.ruleTestOf('#minecraft:logs').test(b.blockState, l.random)
			].join('/') +
			' END'
	)
})
```

## What it does

Block.custom accepted a callback that checked both the block ID and its axis. Calling check on the X-axis oak log returned true.
