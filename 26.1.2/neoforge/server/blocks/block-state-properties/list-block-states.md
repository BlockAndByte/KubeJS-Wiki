---
title: List the possible states of an oak log
topic_id: core.server.list-block-states
kind: guide
folders:
  - server_scripts
examples:
  - core.server.list-block-states.example
section: Server scripts
related:
  - core.server.combine-block-matches
  - core.server.count-matching-blocks
  - core.server.guide-light-glowstone-emission
  - core.server.world-state
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand and read the server log.

## Syntax

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`event.hand.name()`

## Example

```javascript
// Run the check when a player uses oak log.
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Read all possible states for this block type.
	const states = event.block.block.blockStates
	// Collect the three log orientations.
	const axes = []
	for (const state of states) axes.push(state.getValue(Java.loadClass('net.minecraft.world.level.block.RotatedPillarBlock').AXIS).name())
	console.info('RESULT statecounts.count ' + states.size())
	console.info('RESULT statecounts.axes ' + axes.sort().join('/'))
	console.info('RESULT statecounts.current ' + states.contains(event.block.blockState))
})
```

## What it does

`getBlockStates()` lists all possible states of the block type. The oak log has three orientations, X, Y and Z. The list contains the state of the log you clicked. Reading the list leaves the block in place.
