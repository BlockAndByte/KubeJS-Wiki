---
title: "Look up a direction by name"
topic_id: core.server.block-facing-map
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-facing-map.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-facing-map.js`

```javascript
// Look up a direction by name.
ServerEvents.loaded(event => {
	const l = event.server.overworld()
	// Look up a direction by name.
	const b = l.getBlock(0, 80, 0)
	// Look up a direction by name.
	b.set('minecraft:oak_log', { axis: 'x' })
	const plain = Block.id('minecraft:oak_log')
	// Look up a direction by name.
	const x = Block.id('minecraft:oak_log', { axis: 'x' })
	// Look up a direction by name.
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
				// Look up a direction by name.
				BlockStatePredicate.ruleTestOf('#minecraft:logs').test(b.blockState, l.random)
			].join('/') +
			' END'
	)
})
```

## What it does

Block.facing contained six directions. The north and up entries matched Direction.north and Direction.up.
