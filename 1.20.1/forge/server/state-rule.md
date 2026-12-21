---
title: "Convert a block filter to a rule test"
topic_id: core.server.state-rule
kind: guide
folders:
  - server_scripts
examples:
  - core.server.state-rule.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/state-rule.js`

## Syntax

`predicate.asRuleTest()` adapts a block state predicate to a rule test.

## Example

```javascript
// Convert a block filter to a rule test.
ServerEvents.loaded(event => {
	// Load the state predicate helper.
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	// Load the block ID predicate.
	const ByID = Java.loadClass('dev.latvian.mods.kubejs.block.predicate.BlockIDPredicate')
	// Access vanilla block definitions.
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Select the Overworld.
	const l = event.server.overworld()
	// Convert a block filter to a rule test.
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
				// Convert a block filter to a rule test.
				tag.asRuleTest().test(y, l.random),
				// Convert a block filter to a rule test.
				P.ruleTestOf('minecraft:stone').test(y, l.random),
				P.fromString('*').test(x),
				P.fromString('-').test(x)
			].join('/')
	)
})
```

## What it does

On a `BlockStatePredicate` created from `#minecraft:logs`, `asRuleTest()` accepted an oak log. The rule from `BlockStatePredicate.ruleTestOf('minecraft:stone')` rejected it.
