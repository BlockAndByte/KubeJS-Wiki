---
title: "Read the fluid at a placement target"
topic_id: core.startup.placement-fluid
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.placement-fluid.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/placement-fluid.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	const Water = Java.loadClass('net.minecraft.world.level.material.Fluids').WATER
	function details(ctx) {
		return [
			ctx.clickedBlock.id,
			ctx.nearestLookingDirection,
			ctx.nearestLookingVerticalDirection,
			ctx.horizontalDirection,
			ctx.rotation,
			ctx.clickLocation.x(),
			ctx.hand.name(),
			ctx.fluidStateAtClickedPos.isEmpty(),
			ctx.isClickedPosIn(Water)
		].join('/')
	}
	let first = true
	event.create('pad').canBeReplaced(ctx => {
		if (first) {
			first = false
			console.info('CORE1201 pad ' + details(ctx) + ' END')
		}
		return false
	})
	event
		.create('grate')
		.waterlogged()
		.placementState(ctx => {
			console.info(
				'CORE1201 grate ' +
					details(ctx) +
					'/' +
					ctx.replacingClickedOnBlock() +
					' END'
			)
			ctx.waterlogged(true)
		})
})
```

## What it does

The support block's replacement callback saw an empty fluid state. The new block's placement callback saw water in the space above it. The call `ctx.waterlogged(true)` set the resulting grate's waterlogged property to true.
