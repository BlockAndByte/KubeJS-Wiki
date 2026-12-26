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

`kubejs/server_scripts/block-custom-condition.js`

## Syntax

`Block.custom(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `block => { … }` | Decides which values match. |

`Block.custom(callback)` checks the wrapper against an ID and axis in a single predicate.

## Example

```javascript
// Check a custom block condition.
ServerEvents.loaded(event => {
	// Select the Overworld.
	const l = event.server.overworld()
	// Check a custom block condition.
	const b = l.getBlock(0, 80, 0)
	// Check a custom block condition.
	b.set('minecraft:oak_log', { axis: 'x' })
	// Match the log regardless of axis.
	const plain = Block.id('minecraft:oak_log')
	// Check a custom block condition.
	const x = Block.id('minecraft:oak_log', { axis: 'x' })
	// Check a custom block condition.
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
				// Check a custom block condition.
				BlockStatePredicate.ruleTestOf('#minecraft:logs').test(b.blockState, l.random)
			].join('/')
	)
})
```

## What it does

Block.custom accepted a callback that checked both the block ID and its axis. Calling check on the X-axis oak log returned true.
