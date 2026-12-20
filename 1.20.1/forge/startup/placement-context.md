---
title: "Read the placement context"
topic_id: core.startup.placement-context
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.placement-context.example1
---

Save the following script before starting Minecraft. Restart after changing startup scripts.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/startup_scripts/placement-context.js`

```javascript
// Pass the registry ID and registration callback.
StartupEvents.registry('block', event => {
	event
		.create('grate')
		.waterlogged()
		.placementState(ctx => {
			ctx.waterlogged()
			console.info(
				'CORE1201 context ' +
					[
						ctx.clickedPos.x,
						ctx.clickedPos.y,
						ctx.clickedFace,
						ctx.item.id,
						ctx.player != null,
						ctx.isInside(),
						ctx.isInWater()
					].join('/') +
					' END'
			)
			console.info(
				'CORE1201 placement ' +
					[
						ctx.clickedPos.x,
						ctx.canPlace(),
						ctx.isReplacingSelf(),
						ctx.isSecondaryUseActive(),
						ctx.nearestLookingDirections.length
					].join('/') +
					' END'
			)
		})
})
```

## What it does

In the `placementState` callback, `ctx.clickedPos` identified the destination above the stone base. Both placements returned up for `ctx.clickedFace`, the grate for `ctx.item.id`, a player for `ctx.player` and six entries in `ctx.nearestLookingDirections`. With the player crouching, both callback objects reported secondary use, the top face and a target at Y 80. The player, level, six directions and held birch planks matched in both.
