---
title: "Register a living entity"
topic_id: addon.entityjs.register-a-living-entity
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-living-entity.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-a-living-entity.js`. Restart Minecraft.

## Syntax

`sized(width, height)` sets the hitbox in blocks. `onAddedToWorld(callback)` runs when the entity joins a level.

## Example

```javascript
// Register an entity type using the startup callback.
StartupEvents.registry('entity_type', event => {
	// Supply the registry ID and the EntityJS builder type.
	event.create('kubejs:test_living', 'entityjs:living')
		// Set the width and height in blocks.
		.sized(1.25, 1.75)
		.mobCategory('creature')
		.fireImmune(true)
		.clientTrackingRange(7)
		.updateInterval(5)
		.saves(false)
		.setSummonable(true)
		.isPushable(false)
		.setMaxFallDistance(entity => 12)
		.canSpawnFarFromPlayer(true)
		.isAttackable(entity => false)
		.canBreatheUnderwater(true)
		.isSensitiveToWater(entity => true)
		.isAffectedByPotions(entity => false)
		.canFreeze(entity => false)
		.isSleeping(entity => true)
		.onAddedToWorld(entity => entity.addTag('joined'))
})
```

## What it does

The spawned entity had a 1.25 by 1.75 hitbox and the joined tag. It reported fire immunity and a maximum fall distance of 12. Supply your own model and texture for rendering.

## Issues

The entity still reported that it could be attacked and could not breathe underwater immediately after spawning. Check these separately before relying on the two settings.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
