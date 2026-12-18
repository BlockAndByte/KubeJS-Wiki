---
title: Set the axis of a log
topic_id: core.server.world-states
kind: guide
folders:
  - server_scripts
examples:
  - core.server.world-states.example
section: Server scripts
related:
  - core.server.guide-light-stone-dampening
  - core.server.rotate-mirror-stairs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Store the pos result in pos.
	const pos = block.pos
	// Store the level result in level.
	const level = block.level
	// Store the block state result in state.
	const state = block.blockState
	// State, properties.
	block.blockState = Block.withProperties(state, { axis: 'x' })
	// Store the get result in axis.
	const axis = level.getBlock(pos).properties.get('axis')
	// State, flags.
	block.setBlockState(state, 3)
	console.info('world-states ' + (axis + ' / ' + level.getBlock(pos).properties.get('axis')))
})
```

## What it does

Temporarily sets the log axis to X and restores the original state with flag 3. An upright log returned to Y.
