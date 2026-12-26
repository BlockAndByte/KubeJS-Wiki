---
title: "Filter a block by its axis"
topic_id: core.server.block-id-axis
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-id-axis.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/block-id-axis.js`

## Syntax

`Block.id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:oak_log'` | Block identifier that must match before checking properties. |

`Block.id(id, properties)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'minecraft:oak_log'` | Block identifier that must match before checking properties. |
| `properties` | `{ axis: 'x' }` | Required block state properties in addition to the block ID. |

`Block.id(id, properties)` constrains the block ID by the requested state properties.

## Example

```javascript
// Filter a block by its axis.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Filter a block by its axis.
	const b = l.getBlock(0, 80, 0)
	// Filter a block by its axis.
	b.set('minecraft:oak_log', { axis: 'x' })
	// Match the log regardless of axis.
	const plain = Block.id('minecraft:oak_log')
	// Filter a block by its axis.
	const x = Block.id('minecraft:oak_log', { axis: 'x' })
	// Filter a block by its axis.
	const y = Block.id('minecraft:oak_log', { axis: 'y' })
	// Require the expected block and orientation.
	const custom = Block.custom(
		block => block.id === 'minecraft:oak_log' && block.properties.axis === 'x'
	)
	console.info(
		'matches ' +
			[
				plain.check(b),
				x.check(b),
				y.check(b),
				custom.check(b),
				x.getBlockProperties().get(0).property().name
			].join('/')
	)
	console.info(
		'facing ' +
			[
				Block.facing.size(),
				Block.facing.get('north') === Direction.north,
				Block.facing.get('up') === Direction.up
			].join('/')
	)
	console.info(
		'state ' +
			[
				BlockStatePredicate.fromString('minecraft:oak_log[axis=x]').test(
					b.blockState
				),
				// Filter a block by its axis.
				BlockStatePredicate.ruleTestOf('#minecraft:logs').test(b.blockState, l.random)
			].join('/')
	)
})
```

## What it does

Block.id('minecraft:oak_log') matched the log without checking orientation. Adding `{axis:'x'}` as the second argument matched a sideways log on the X axis. Using `{axis:'y'}` rejected the same block. The predicate matched both a block and a block state with axis X, rejected axis Z, and matched its own generated state.
