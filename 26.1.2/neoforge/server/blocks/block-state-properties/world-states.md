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
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click an oak log with your main hand. Read the result in the server log.

## Syntax

`block.setBlockState(state, flags)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `state` | `state` | Block state to place at the selected position. |
| `flags` | `3` | Flags that control updates when the block changes. |

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:oak_log'` | Block that the event must involve. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

Save `block.blockState` before assigning the changed state. `block.setBlockState(state, flags)` restores the saved state.

`block.setBlockState(state, 3)` State, flags.

## Example

```javascript
// Match minecraft:oak_log, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:oak_log', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Get block from this event.
	const block = event.block
	// Read the block position.
	const pos = block.pos
	// Get the level containing the block.
	const level = block.level
	// Save the original log state for restoration.
	const state = block.blockState
	// State, properties.
	block.blockState = Block.withProperties(state, { axis: 'x' })
	// Read the axis after changing the log.
	const axis = level.getBlock(pos).properties.get('axis')
	// State, flags.
	block.setBlockState(state, 3)
	console.info('world-states ' + (axis + ' / ' + level.getBlock(pos).properties.get('axis')))
})
```

## What it does

Temporarily sets the log axis to X and restores the original state with flag 3. An upright log returned to Y.

To inspect a different axis without placing a block, [work with the state in memory](block-state.md).
