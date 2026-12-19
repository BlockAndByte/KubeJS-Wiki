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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/predicate-state-match.js`

```javascript
// Match one log orientation.
ServerEvents.loaded(event => {
	const P = Java.loadClass('dev.latvian.mods.kubejs.block.state.BlockStatePredicate')
	const l = event.server.overworld()
	// Match one log orientation.
	const b = l.getBlock(0, 80, 0)
	// Match one log orientation.
	b.set('minecraft:oak_log', { axis: 'x' })
	const x = b.blockState
	const y = x.block.defaultBlockState()
	const block = P.of(x.block)
	const state = P.of(x)
	const tag = P.of('#minecraft:logs')
	const pair = P.of(['minecraft:stone', state])
	console.info(
		'CORE1201 parts ' +
			[
				block.block() === x.block,
				state.state() === x,
				tag.tag().location(),
				pair.list().size()
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 matches ' +
			[block, state, tag, pair].map(p => [p.test(x), p.test(y)].join('/')).join(',') +
			' END'
	)
})
```

## What it does

A block predicate built from an X-axis oak log state matched that orientation and rejected the default upright log. A predicate built from the block itself or #minecraft:logs matched both orientations. Adding stone as another choice preserved the orientation restriction for oak logs.
