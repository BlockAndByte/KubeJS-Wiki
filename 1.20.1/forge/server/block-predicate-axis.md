---
title: "Match a block property"
topic_id: core.server.block-predicate-axis
kind: guide
folders:
  - server_scripts
examples:
  - core.server.block-predicate-axis.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/block-predicate-axis.js`

## Syntax

`predicate.with(property, value)` restricts the ID predicate to the given axis.

## Example

```javascript
// Match a block property.
ServerEvents.loaded(event => {
	// Load the state predicate helper.
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	// Load the block ID predicate.
	const ByID = Java.loadClass('dev.latvian.mods.kubejs.block.predicate.BlockIDPredicate')
	// Access vanilla block definitions.
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Select the Overworld.
	const l = event.server.overworld()
	// Match a block property.
	const a = new ByID(Utils.id('minecraft:oak_log')).with('axis', 'x')
	// Read the horizontal state.
	const x = a.getBlockState()
	// Use the default vertical state.
	const y = B.OAK_LOG.defaultBlockState()
	// Match the logs tag.
	const tag = P.fromString('#minecraft:logs')
	// Allow either log or stone.
	const both = P.of(['minecraft:oak_log', 'minecraft:stone'])
	// Parse the exact axis requirement.
	const exact = P.fromString('minecraft:oak_log[axis=x]')
	console.info(
		'axes ' +
			[
				a.getBlockProperties().size(),
				a.checkState(x),
				a.checkState(y),
				exact.test(x),
				exact.test(y)
			].join('/')
	)
	console.info(
		'sets ' +
			[
				both.getBlockIds().size(),
				both.getBlocks().size(),
				both.getBlockStates().size(),
				both.testBlock(B.STONE),
				both.testBlock(B.DIRT)
			].join('/')
	)
	console.info(
		'rule ' +
			[
				tag.test(x),
				// Match a block property.
				tag.asRuleTest().test(y, l.random),
				// Match a block property.
				P.ruleTestOf('minecraft:stone').test(y, l.random),
				P.fromString('*').test(x),
				P.fromString('-').test(x)
			].join('/')
	)
})
```

## What it does

An oak log `BlockIDPredicate` with `with('axis', 'x')` matched a log along the X axis and rejected the default vertical log. The string `minecraft:oak_log[axis=x]` passed to `BlockStatePredicate.fromString()` gave the same result. The classes are in the predicate and state subpackages of `dev.latvian.mods.kubejs.block`. Rebuilding a PropertyObject from the oak log’s property and value preserved the axis name and X value. The new pair compared equal to the original. For stone, dirt and sand, `and` kept only the shared matches and `or` accepted either match. `negate()` and `BlockStatePredicate.not` inverted the results. `BlockStatePredicate.isEqual` matched the specified state. When a stone ore target produced dirt, `check` matched dirt, rejected stone and returned false for an empty list.
