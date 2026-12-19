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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/update-shape.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	let first = true
	event.create('pad').canBeReplaced(ctx => {
		const replace = ctx.canBeReplaced()
		if (first) {
			first = false
			console.info('CORE1201 replace ' + replace + ' END')
		}
		return replace
	})
	event
		.create('grate')
		.waterlogged()
		.placementState(ctx => {
			const pos = ctx.clickedPos
			const base = ctx.clickedBlock.down
			ctx.waterlogged(true)
			// Update a block shape during placement.
			ctx.updateShape('down', base.blockState, ctx.level, pos, base.pos)
			console.info(
				'CORE1201 shape ' +
					[ctx.state.getFluidState().isEmpty(), base.id].join('/') +
					' END'
			)
		})
})
```

## What it does

The placement handler called `ctx.updateShape('down', base.blockState, ctx.level, pos, base.pos)` with the direction, adjacent state, level, new position and neighbor position. The updated state contained fluid, and the placed grate remained waterlogged.
