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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/state-rule.js`

```javascript
// Convert a block filter to a rule test.
ServerEvents.loaded(event => {
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	const ByID = Java.loadClass('dev.latvian.mods.kubejs.block.predicate.BlockIDPredicate')
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const l = event.server.overworld()
	// Convert a block filter to a rule test.
	const a = new ByID(Utils.id('minecraft:oak_log')).with('axis', 'x')
	const x = a.getBlockState()
	const y = B.OAK_LOG.defaultBlockState()
	const tag = P.fromString('#minecraft:logs')
	const both = P.of(['minecraft:oak_log', 'minecraft:stone'])
	const exact = P.fromString('minecraft:oak_log[axis=x]')
	console.info(
		'CORE1201 axes ' +
			[
				a.getBlockProperties().size(),
				a.checkState(x),
				a.checkState(y),
				exact.test(x),
				exact.test(y)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 sets ' +
			[
				both.getBlockIds().size(),
				both.getBlocks().size(),
				both.getBlockStates().size(),
				both.testBlock(B.STONE),
				both.testBlock(B.DIRT)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 rule ' +
			[
				tag.test(x),
				// Convert a block filter to a rule test.
				tag.asRuleTest().test(y, l.random),
				// Convert a block filter to a rule test.
				P.ruleTestOf('minecraft:stone').test(y, l.random),
				P.fromString('*').test(x),
				P.fromString('-').test(x)
			].join('/') +
			' END'
	)
})
```

## What it does

On a `BlockStatePredicate` created from `#minecraft:logs`, `asRuleTest()` accepted an oak log. The rule from `BlockStatePredicate.ruleTestOf('minecraft:stone')` rejected it.
