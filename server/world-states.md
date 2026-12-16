---
layout: wiki
title: "Set the axis of a log"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click an oak log with your main hand. Read the result in the server log.

```javascript
// Handle the matching right-click interaction.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.getHand().name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.getBlock()
	// Store the pos result in pos.
	const pos = block.getPos()
	// Store the level result in level.
	const level = block.getLevel()
	// Store the block state result in state.
	const state = block.getBlockState()
	block.setBlockState(Block.withProperties(state, { axis: 'x' }))
	// Store the get result in axis.
	const axis = level.getBlock(pos).getProperties().get('axis')
	block.setBlockState(state, 3)
	console.info('world-states ' + (axis + ' / ' + level.getBlock(pos).getProperties().get('axis')))
})
```

## What it does

Temporarily sets the log axis to X and restores the original state with flag 3. An upright log returned to Y.
