---
title: "Match one log orientation"
topic_id: core.server.predicate-state-match
kind: guide
folders:
  - server_scripts
examples:
  - core.server.predicate-state-match.example1
---

> Use an isolated test world.

Load this server script before opening the test world.

`kubejs/server_scripts/predicate-state-match.js`

## Syntax

`P.of(state)` matches a specific state. Compare the block-only and tag predicates.

## Example

```javascript
// Match one log orientation.
ServerEvents.loaded(event => {
	// Load the predicate factory.
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	// Select the Overworld.
	const l = event.server.overworld()
	// Match one log orientation.
	const b = l.getBlock(0, 80, 0)
	// Match one log orientation.
	b.set('minecraft:oak_log', { axis: 'x' })
	// Read the horizontal state.
	const x = b.blockState
	// Read the comparison state.
	const y = x.block.defaultBlockState()
	// Select by block type.
	const block = P.of(x.block)
	// Select by exact state.
	const state = P.of(x)
	// Select by tag.
	const tag = P.of('#minecraft:logs')
	// Combine stone and the required state.
	const pair = P.of(['minecraft:stone', state])
	console.info(
		'parts ' +
			[
				block.block() === x.block,
				state.state() === x,
				tag.tag().location(),
				pair.list().size()
			].join('/')
	)
	console.info(
		'matches ' +
			[block, state, tag, pair].map(p => [p.test(x), p.test(y)].join('/')).join(',')
	)
})
```

## What it does

A block predicate built from an X-axis oak log state matched that orientation and rejected the default upright log. A predicate built from the block itself or #minecraft:logs matched both orientations. Adding stone as another choice preserved the orientation restriction for oak logs.
