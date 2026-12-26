---
title: "Register a custom pig from an existing class"
topic_id: addon.entityjs.register-a-custom-pig-from-an-existing-class
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-a-custom-pig-from-an-existing-class.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-a-custom-pig-from-an-existing-class.js`. Restart Minecraft.

## Syntax

`createCustom(id, className, callback)` uses an existing entity class. `sized(width, height)` sets the bounding box.

## Example

```javascript
// Register a pig variant without a separate spawn egg.
StartupEvents.registry('entity_type', event => {
	// Supply the ID, base entity class name and modification callback.
	const pig = event.createCustom('kubejs:field_pig', 'net.minecraft.world.entity.animal.Pig', builder => {})
	pig.noEggItem()
	pig.setRendererFromType('minecraft:pig')
	// Set the width and height in blocks.
	pig.sized(1.5, 1)
	pig.mobCategory('creature')
	pig.fireImmune(true)
	pig.saves(true)
	pig.setSummonable(true)
	pig.canSpawnFarFromPlayer(true)
	pig.clientTrackingRange(7)
	pig.updateInterval(4)
	pig.attributes(attributes => {
		// Supply the maximum health attribute and its base value.
		attributes.add('minecraft:generic.max_health', 16)
	})
})
```

## What it does

The in-memory pig had a width of 1.5 blocks, a height of one block, fire immunity and 16 maximum health. The renderer was not displayed.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
