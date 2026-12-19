---
title: "List matching block states"
topic_id: core.server.state-list-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.server.state-list-filter.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/state-list-filter.js`

```javascript
// List matching block states.
ServerEvents.loaded(event => {
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	const ByID = Java.loadClass('dev.latvian.mods.kubejs.block.predicate.BlockIDPredicate')
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const l = event.server.overworld()
	// List matching block states.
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
				// List matching block states.
				tag.asRuleTest().test(y, l.random),
				// List matching block states.
				P.ruleTestOf('minecraft:stone').test(y, l.random),
				P.fromString('*').test(x),
				P.fromString('-').test(x)
			].join('/') +
			' END'
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.block.state.BlockStatePredicate` and pass oak log and stone IDs as an array to `of()`. Both `getBlockIds()` and `getBlocks()` returned two entries. The three log axes and stone made four entries in `getBlockStates()`.
