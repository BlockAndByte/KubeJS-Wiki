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

`kubejs/startup_scripts/placement-angles.js`

Use one registration per block ID. Other examples reuse the same ID with different settings.

## Syntax

`ctx.horizontalDirection` reports the horizontal direction. The nearest look direction can also include the vertical axis.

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

The replacement and placement callbacks both reported south for `ctx.horizontalDirection` and `ctx.nearestLookingDirection`, down for `ctx.nearestLookingVerticalDirection`, and the main hand for `ctx.hand`. For the centered hit on the block at x = 0, `ctx.clickLocation.x()` returned 0.5.
