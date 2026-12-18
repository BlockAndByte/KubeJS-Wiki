---
title: EntityJS
topic_id: addon.entityjs.overview
kind: addon
addon_id: entityjs
folders:
  - server_scripts
  - startup_scripts
examples:
  - addon.entityjs.overview.example
section: Addons
---

Installed version `26.1.2-2.4.6` on Minecraft 26.1.2 NeoForge.

Requires GeckoLib.

Folder `kubejs/startup_scripts/`

```javascript
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Register kubejs:audit_cow with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_cow', 'minecraft:cow')
})
```

## What it does

Registers a new entity type. The headless test creates an instance and checks that it is a cow.

## Register more entity types

```javascript
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Register kubejs:audit_zombie with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_zombie', 'minecraft:zombie')
	// Register kubejs:audit_projectile with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:audit_projectile', 'entityjs:projectile')
})
```

The server instantiates the registered types as a zombie and a projectile.

## Modify an existing entity attribute

Put this example in `kubejs/startup_scripts/`.

```javascript
// Handle EntityJSEvents.attributes with the callback below.
EntityJSEvents.attributes(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:pig and apply the changes in the callback.
	event.modify('minecraft:pig', attributes => {
		// Attribute, base value.
		attributes.add('minecraft:max_health', 18)
	})
})
```

A spawned pig has a maximum health of 18.

## Replace a mob's goals

Put this example in `kubejs/server_scripts/`.

```javascript
// Handle EntityJSEvents.addGoalSelectors with the callback below.
// Type, configuration callback.
EntityJSEvents.addGoalSelectors('minecraft:pig', event => {
	// Remove all goals using the values below.
	event.removeAllGoals()
	// Float swim using the values below.
	event.floatSwim(0)
})
```

The spawned pig has just the float goal. The cow control retains its normal goals.

## Edit biome spawn entries

Put this example in `kubejs/server_scripts/`.

```javascript
// Handle EntityJSEvents.biomeSpawns with the callback below.
EntityJSEvents.biomeSpawns(event => {
	// Add spawn using the values below.
	// Entity type, biomes, weight, min count, max count.
	event.addSpawn('minecraft:pig', ['minecraft:desert'], 7, 2, 3)
	// Remove spawn using the values below.
	// Entity type, biomes.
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
	// Type, placement, heightmap, predicate.
	event.replace(
		'minecraft:pig',
		'on_ground',
		'motion_blocking_no_leaves',
		(type, level, reason, pos, random) => pos.x % 2 === 0
	)
})
```

The server’s spawn-placement check accepts the even X coordinate and rejects the adjacent odd one. This replaces the pig predicate and does not trigger a spawn by itself.

## Build a mob brain

Put this example in `kubejs/server_scripts/`. The provider hook supplies the memory and sensor registrations for the replacement brain.

```javascript
// Handle EntityJSEvents.buildBrainProvider with the callback below.
// Type, configuration callback.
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
// Type, configuration callback.
EntityJSEvents.buildBrain('minecraft:pig', event => {
	// Idle activity using the values below.
	// event.idleActivity: priority, behaviors. doNothing: min time, max time.
	event.idleActivity(7, [event.behaviors.doNothing(20, 20)])
})
```

The pig's brain registers the look-target memory and nearest-living-entities sensor and stores the idle behavior at priority 7. After selecting the idle activity and ticking the brain on the server, the test confirms that the configured behavior starts.

## Handle removal of an existing entity

Put this example in `kubejs/startup_scripts/`.

```javascript
// Handle EntityJSEvents.modifyEntity with the callback below.
EntityJSEvents.modifyEntity(event => {
	// Modify the matching content using the callback below.
	// Select minecraft:rabbit and apply the changes in the callback.
	event.modify('minecraft:rabbit', builder => {
		builder.onRemovedFromWorld(entity => entity.addTag('audit_entityjs_removed'))
	})
})
```

The test removes a spawned rabbit and verifies that its removal callback sets the tag. For an existing cow, `onAddedToWorld` ran on the server. `onRemovedFromWorld` ran on both sides, and `onClientRemoval` ran on the client. If a callback should change gameplay only once, keep that change on the server.

## Render and animate a custom living entity

Put this example in `kubejs/startup_scripts/`. It uses the wyrm assets bundled with EntityJS.

```javascript
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Register visual_wyrm with the settings below.
	event
		// ID, builder type.
		.create('visual_wyrm', 'entityjs:living')
		.modelResource(() => 'kubejs:geckolib/models/entity/wyrm.geo.json')
		.textureResource(() => 'kubejs:textures/entity/wyrm.png')
		.animationResource(() => 'kubejs:geckolib/animations/entity/wyrm.animation.json')
		.newGeoLayer(layer => layer.textureResource(() => 'minecraft:textures/block/red_wool.png'))
		// Name, translation ticks length, predicate.
		.addAnimationController('idle', 0, animation => {
			animation.thenLoop('idle')
			return true
		})
})
```

After restarting, `/summon kubejs:visual_wyrm` spawns the wyrm. Its idle animation moves its tail, and the added layer renders with the red wool texture.

On a fresh animation controller, `thenWait(12)` added a twelve-tick pause. `thenPlayXTimes` with a count of three created three stages. A count of zero left the controller empty. Use `then` to build a sequence in order. These checks inspected controller state.

For armor layers, `setLegArmorBone` selected the right leg and `setFeetArmorBone` selected the right foot. Use the separate left and right setters to map both sides. `withArmorBoneMapping` cleared the previous mappings and used the supplied map.

The living, animated projectile and custom model checks resolved both the model and the animation above to `kubejs:entity/wyrm`. The texture kept its full `kubejs:textures/entity/wyrm.png` path.

`modelSize` takes height first and width second. Passing 1.25 and 0.75 produced those height and width scales on all three renderers. `shouldRenderAtSqrDistance` receives squared distance. For an eight-block cutoff, compare `distanceToPlayer` with 64.

In model and renderer factory callbacks, `getModelManager()` returned the same entity model set as `getModelSet()`. `getItemInHandRenderer()` and `getItemRenderer()` both returned the item model resolver. Use `bakeLayer` to obtain the parts of a model layer.

## Navigation

Compare [ground navigation](entityjs-navigation.md) with [a route through water](entityjs-water-route.md).

[Source repository](https://github.com/liopyu/EntityJS) · [All addons](index.md)
