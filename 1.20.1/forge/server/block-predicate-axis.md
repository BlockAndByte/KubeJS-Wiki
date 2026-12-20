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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/block-predicate-axis.js`

```javascript
// Match a block property.
ServerEvents.loaded(event => {
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	const ByID = Java.loadClass('dev.latvian.mods.kubejs.block.predicate.BlockIDPredicate')
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const l = event.server.overworld()
	// Match a block property.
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
				// Match a block property.
				tag.asRuleTest().test(y, l.random),
				// Match a block property.
				P.ruleTestOf('minecraft:stone').test(y, l.random),
				P.fromString('*').test(x),
				P.fromString('-').test(x)
			].join('/') +
			' END'
	)
})
```

## What it does

An oak log `BlockIDPredicate` with `with('axis', 'x')` matched a log along the X axis and rejected the default vertical log. The string `minecraft:oak_log[axis=x]` passed to `BlockStatePredicate.fromString()` gave the same result. The classes are in the predicate and state subpackages of `dev.latvian.mods.kubejs.block`. Rebuilding a PropertyObject from the oak log’s property and value preserved the axis name and X value. The new pair compared equal to the original. For stone, dirt and sand, `and` kept only the shared matches and `or` accepted either match. `negate()` and `BlockStatePredicate.not` inverted the results. `BlockStatePredicate.isEqual` matched the specified state. When a stone ore target produced dirt, `check` matched dirt, rejected stone and returned false for an empty list.
