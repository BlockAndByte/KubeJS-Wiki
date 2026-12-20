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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/default-replacement.js`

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
			// Check whether a block is replaceable.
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

The replacement callback read `ctx.canBeReplaced()` as false on the support block. Returning that value left the support in place and put the new block above it. The replacement test reads the current block at the target position. The same context returned false with stone there and true after the target became air.
