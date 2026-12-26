---
title: "Update a block shape during placement"
topic_id: core.startup.update-shape
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.update-shape.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/update-shape.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.updateShape(direction, state, level, pos, neighborPos)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `direction` | `'down'` | Direction from the current block to the neighbor. |
| `state` | `base.blockState` | Block state supplied for the shape update. |
| `level` | `ctx.level` | World where the operation takes place. |
| `pos` | `pos` | Block position in the level. |
| `neighborPos` | `base.pos` | Position of the neighboring block. |

`ctx.updateShape(direction, state, level, pos, neighborPos)` passes the neighboring state before the level, destination and neighbor positions.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	let first = true
	// Register the supporting pad.
	event.create('pad').canBeReplaced(ctx => {
		// Read its normal replacement decision.
		const replace = ctx.canBeReplaced()
		if (first) {
			first = false
			console.info('replace ' + replace)
		}
		return replace
	})
	event
		.create('grate')
		.waterlogged()
		.placementState(ctx => {
			// Identify the placement destination.
			const pos = ctx.clickedPos
			// Read the support below it.
			const base = ctx.clickedBlock.down
			ctx.waterlogged(true)
			// Update a block shape during placement.
			ctx.updateShape('down', base.blockState, ctx.level, pos, base.pos)
			console.info(
				'shape ' +
					[ctx.state.getFluidState().isEmpty(), base.id].join('/')
			)
		})
})
```

## What it does

The placement handler called `ctx.updateShape('down', base.blockState, ctx.level, pos, base.pos)` with the direction, adjacent state, level, new position and neighbor position. The updated state contained fluid, and the placed grate remained waterlogged.
