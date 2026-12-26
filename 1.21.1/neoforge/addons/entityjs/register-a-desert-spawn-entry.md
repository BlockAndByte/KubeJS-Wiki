---
title: "Register a desert spawn entry"
topic_id: addon.entityjs.register-a-desert-spawn-entry
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-desert-spawn-entry.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-a-desert-spawn-entry.js`. Restart Minecraft.

## Syntax

`biomeSpawn(biomes, weight, minimum, maximum)` adds the entry. `spawnPlacement(type, heightmap, predicate)` controls where spawning is allowed.

## Example

```javascript
// Register an animal with a desert spawn entry.
StartupEvents.registry('entity_type', event => {
	// Name the new entity and choose the animal builder.
	const mob = event.create('kubejs:sand_animal', 'entityjs:animal')
	mob.mobCategory('creature')
	mob.immuneTo('minecraft:cactus')
	// Supply the biome list, weight, minimum group and maximum group.
	mob.biomeSpawn(['minecraft:desert'], 13, 2, 4)
	// Read Minecraft’s ground placement rule.
	const ground = Java.loadClass('net.minecraft.world.entity.SpawnPlacementTypes').ON_GROUND
	// Set the placement type, heightmap and a predicate that blocks natural spawns for this check.
	mob.spawnPlacement(ground, 'world_surface', () => false)
})
```

## What it does

The desert list included the animal at weight 13 in groups of two to four. The forest list excluded it. The predicate deliberately returned false, so the example keeps the custom animal from spawning naturally.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
