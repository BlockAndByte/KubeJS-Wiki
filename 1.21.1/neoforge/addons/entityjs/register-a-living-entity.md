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

`event.create(id, type).sized(width, height).mobCategory(mobCategory).fireImmune(enabled).clientTrackingRange(clientTrackingRange).updateInterval(updateInterval).saves(enabled).setSummonable(enabled).isPushable(enabled).setMaxFallDistance(callback).canSpawnFarFromPlayer(enabled).isAttackable(callback).canBreatheUnderwater(enabled).isSensitiveToWater(callback).isAffectedByPotions(callback).canFreeze(callback).isSleeping(callback).onAddedToWorld(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:test_living'` | Registry name for the new entry. |
| `type` | `'entityjs:living'` | Selects the builder type. |
| `width` | `1.25` | Width of the hitbox in blocks. |
| `height` | `1.75` | Height of the hitbox in blocks. |
| `mobCategory` | `'creature'` | Selects the entity’s spawning category. |
| `fireImmune.enabled` | `true` | Controls immunity to fire damage. |
| `clientTrackingRange` | `7` | Sets how far away clients track the entity. |
| `updateInterval` | `5` | Sets the interval between tracking updates. |
| `saves.enabled` | `false` | Controls whether the entity is saved with the world. |
| `setSummonable.enabled` | `true` | Allows the entity to be summoned by command. |
| `isPushable.enabled` | `false` | Controls whether other entities can push it. |
| `setMaxFallDistance.callback` | `entity => { … }` | Returns the maximum fall distance for this entity. |
| `canSpawnFarFromPlayer.enabled` | `true` | Allows spawning far from a player. |
| `isAttackable.callback` | `entity => { … }` | Determines whether the entity can be attacked. |
| `canBreatheUnderwater.enabled` | `true` | Controls whether this entity can breathe underwater. |
| `isSensitiveToWater.callback` | `entity => { … }` | Determines whether water harms the entity. |
| `isAffectedByPotions.callback` | `entity => { … }` | Determines whether potions can affect the entity. |
| `canFreeze.callback` | `entity => { … }` | Determines whether the entity can freeze. |
| `isSleeping.callback` | `entity => { … }` | Reports whether the entity is sleeping. |
| `onAddedToWorld.callback` | `entity => { … }` | Runs when the entity enters a level. |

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
