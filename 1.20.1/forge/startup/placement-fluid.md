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

`kubejs/startup_scripts/placement-fluid.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.isClickedPosIn(fluid)` checks fluid at the position for the current callback. Compare the support and destination readings separately.

## Example

```javascript
// The ID selects the registry. The function adds entries to it.
StartupEvents.registry('block', event => {
	// Load water for the fluid check.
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
	// Record the support block placement context.
	event.create('pad').canBeReplaced(ctx => {
		if (first) {
			first = false
			console.info('pad ' + details(ctx))
		}
		return false
	})
	event
		.create('grate')
		.waterlogged()
		.placementState(ctx => {
			console.info(
				'grate ' +
					details(ctx) +
					'/' +
					ctx.replacingClickedOnBlock()
			)
			ctx.waterlogged(true)
		})
})
```

## What it does

The support block's replacement callback saw an empty fluid state. The new block's placement callback saw water in the space above it. The call `ctx.waterlogged(true)` set the resulting grate's waterlogged property to true.
