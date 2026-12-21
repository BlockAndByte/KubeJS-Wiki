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

`kubejs/server_scripts/state-list-filter.js`

## Syntax

`P.of(filters)` combines alternatives. The example supplies two block IDs.

## Example

```javascript
// List matching block states.
ServerEvents.loaded(event => {
	// Load the state predicate helper.
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	// Load the block ID predicate.
	const ByID = Java.loadClass('dev.latvian.mods.kubejs.block.predicate.BlockIDPredicate')
	// Access vanilla block definitions.
	const B = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Select the Overworld.
	const l = event.server.overworld()
	// List matching block states.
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
				// List matching block states.
				tag.asRuleTest().test(y, l.random),
				// List matching block states.
				P.ruleTestOf('minecraft:stone').test(y, l.random),
				P.fromString('*').test(x),
				P.fromString('-').test(x)
			].join('/')
	)
})
```

## What it does

Load `dev.latvian.mods.kubejs.block.state.BlockStatePredicate` and pass oak log and stone IDs as an array to `of()`. Both `getBlockIds()` and `getBlocks()` returned two entries. The three log axes and stone made four entries in `getBlockStates()`.
