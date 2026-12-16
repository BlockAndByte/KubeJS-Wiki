---
layout: wiki
title: "EntityJS"
section: Addons
---

Installed version `26.1.2-2.4.6` on Minecraft 26.1.2 NeoForge.

Requires GeckoLib.

Folder `kubejs/startup_scripts/`

```javascript
// Register the content below during startup.
StartupEvents.registry('entity_type', event => {
	// Register kubejs:audit_cow with the settings below.
	event.create('kubejs:audit_cow', 'minecraft:cow')
})
```

## What it does

Registers a new entity type. The headless test creates an instance and checks that it is a cow.

## Register more entity types

```javascript
// Register the content below during startup.
StartupEvents.registry('entity_type', event => {
	// Register kubejs:audit_zombie with the settings below.
	event.create('kubejs:audit_zombie', 'minecraft:zombie')
	// Register kubejs:audit_projectile with the settings below.
	event.create('kubejs:audit_projectile', 'entityjs:projectile')
})
```

The server instantiates the registered types as a zombie and a projectile.

## Modify an existing entity attribute

```javascript
// Handle EntityJSEvents.attributes with the callback below.
EntityJSEvents.attributes(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:pig', attributes => {
		attributes.add('minecraft:max_health', 18)
	})
})
```

Place this in `kubejs/startup_scripts/`. A spawned pig has a maximum health of 18.

## Replace a mob's goals

Put this example in `kubejs/server_scripts/`.

```javascript
// Handle EntityJSEvents.addGoalSelectors with the callback below.
EntityJSEvents.addGoalSelectors('minecraft:pig', event => {
	// Remove all goals using the values below.
	event.removeAllGoals()
	// Float swim using the values below.
	event.floatSwim(0)
})
```

The spawned pig has just the float goal. The cow control retains its normal goals.

## Edit biome spawn entries

```javascript
// Handle EntityJSEvents.biomeSpawns with the callback below.
EntityJSEvents.biomeSpawns(event => {
	// Add spawn using the values below.
	event.addSpawn('minecraft:pig', ['minecraft:desert'], 7, 2, 3)
	// Remove spawn using the values below.
	event.removeSpawn('minecraft:pig', ['minecraft:plains'])
})
```

Registers a pig spawn entry with weight 7 in deserts and removes pigs from the plains spawn list. The test checks the loaded biome tables.

## Replace a spawn-placement predicate

Put this example in `kubejs/startup_scripts/`.

```javascript
// Handle EntityJSEvents.spawnPlacement with the callback below.
EntityJSEvents.spawnPlacement(event => {
	// Replace using the values below.
	event.replace(
		'minecraft:pig',
		'on_ground',
		'motion_blocking_no_leaves',
		(type, level, reason, pos, random) => pos.getX() % 2 === 0
	)
})
```

The server’s spawn-placement check accepts the even X coordinate and rejects the adjacent odd one. This replaces the pig predicate and does not trigger a spawn by itself.

## Build a mob brain

Put this example in `kubejs/server_scripts/`. The provider hook supplies the memory and sensor registrations for the replacement brain.

```javascript
// Handle EntityJSEvents.buildBrainProvider with the callback below.
EntityJSEvents.buildBrainProvider('minecraft:pig', event => {
	// Load the MemoryModuleType Java class.
	const $Memory = Java.loadClass('net.minecraft.world.entity.ai.memory.MemoryModuleType')
	// Load the SensorType Java class.
	const $Sensor = Java.loadClass('net.minecraft.world.entity.ai.sensing.SensorType')
	// Add memory using the values below.
	event.addMemory($Memory.LOOK_TARGET)
	// Add memory using the values below.
	event.addMemory($Memory.NEAREST_LIVING_ENTITIES)
	// Add memory using the values below.
	event.addMemory($Memory.NEAREST_VISIBLE_LIVING_ENTITIES)
	// Add sensor using the values below.
	event.addSensor($Sensor.NEAREST_LIVING_ENTITIES)
})
// Handle EntityJSEvents.buildBrain with the callback below.
EntityJSEvents.buildBrain('minecraft:pig', event => {
	// Idle activity using the values below.
	event.idleActivity(7, [event.behaviors.doNothing(20, 20)])
})
```

The pig's brain registers the look-target memory and nearest-living-entities sensor and stores the idle behavior at priority 7. After selecting the idle activity and ticking the brain on the server, the test confirms that the configured behavior starts.

## Handle removal of an existing entity

```javascript
// Handle EntityJSEvents.modifyEntity with the callback below.
EntityJSEvents.modifyEntity(event => {
	// Modify the matching content using the callback below.
	event.modify('minecraft:rabbit', builder => {
		builder.onRemovedFromWorld(entity => entity.addTag('audit_entityjs_removed'))
	})
})
```

Put this in `kubejs/startup_scripts/`. The test removes a spawned rabbit and verifies that its removal callback sets the tag.

## Render and animate a custom living entity

Put this example in `kubejs/startup_scripts/`. It uses the wyrm assets bundled with EntityJS.

```javascript
// Register the content below during startup.
StartupEvents.registry('entity_type', event => {
	// Register visual_wyrm with the settings below.
	event
		.create('visual_wyrm', 'entityjs:living')
		.modelResource(() => 'kubejs:geckolib/models/entity/wyrm.geo.json')
		.textureResource(() => 'kubejs:textures/entity/wyrm.png')
		.animationResource(() => 'kubejs:geckolib/animations/entity/wyrm.animation.json')
		.newGeoLayer(layer => layer.textureResource(() => 'minecraft:textures/block/red_wool.png'))
		.addAnimationController('idle', 0, animation => {
			animation.thenLoop('idle')
			return true
		})
})
```

After restarting, `/summon kubejs:visual_wyrm` spawns the wyrm. Its idle animation moves its tail, and the added layer renders with the red wool texture.

[Source repository](https://github.com/liopyu/EntityJS) · [All addons](index.md)
