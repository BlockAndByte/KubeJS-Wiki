---
title: "Check whether a block is replaceable"
topic_id: core.startup.default-replacement
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.default-replacement.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/default-replacement.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`event.create(id).canBeReplaced(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'pad'` | Registry name for the new entry. |
| `callback` | `ctx => { … }` | Decides whether a new placement may replace the block. |

`ctx.canBeReplaced()`

`ctx.canBeReplaced()` reads the default decision inside the callback. Return that value to preserve it.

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
			// Check whether a block is replaceable.
			ctx.updateShape('down', base.blockState, ctx.level, pos, base.pos)
			console.info(
				'shape ' +
					[ctx.state.getFluidState().isEmpty(), base.id].join('/')
			)
		})
})
```

## What it does

The replacement callback read `ctx.canBeReplaced()` as false on the support block. Returning that value left the support in place and put the new block above it. The replacement test reads the current block at the target position. The same context returned false with stone there and true after the target became air.
