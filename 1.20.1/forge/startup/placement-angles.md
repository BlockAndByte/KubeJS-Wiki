---
title: "Read placement direction and hit position"
topic_id: core.startup.placement-angles
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.placement-angles.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/placement-angles.js`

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

The replacement and placement callbacks both reported south for `ctx.horizontalDirection` and `ctx.nearestLookingDirection`, down for `ctx.nearestLookingVerticalDirection`, and the main hand for `ctx.hand`. For the centered hit on the block at x = 0, `ctx.clickLocation.x()` returned 0.5.
