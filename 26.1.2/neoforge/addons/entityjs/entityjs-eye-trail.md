---
title: Hide an Eye of Ender trail
topic_id: addon.entityjs.entityjs-eye-trail
kind: guide
addon_id: entityjs
folders:
  - startup_scripts
examples:
  - addon.entityjs.entityjs-eye-trail.example
section: Addons
---

**Folder** [`kubejs/startup_scripts/`](../../startup/index.md)

Restart Minecraft with this startup script, then run `/summon kubejs:quiet_eye ~ ~2 ~` in a world with commands enabled. The custom eye stays visible briefly without a purple trail.

## Syntax

Call `.disableTrailParticles()` on the new eye type. Set the texture with `.textureLocation` and supply the item stack separately with `.getItem`.

## Example

```javascript
// Register a custom eye that uses the vanilla item texture.
// Target the entity_type registry and use the callback to register entries.
StartupEvents.registry('entity_type', event => {
	// Set its appearance separately from the item it represents.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:quiet_eye', 'minecraft:eye_of_ender')
		.noItem()
		// Scale, Y scale, Z scale.
		.renderScale(0.18, 0.18, 0.18)
		.textureLocation(eye => 'minecraft:textures/item/ender_eye.png')
		.getItem(eye => Item.of('minecraft:ender_eye'))
		.disableTrailParticles()
})
```

## What it does

`disableTrailParticles()` hides the portal particles. `textureLocation()` supplies the image for the flying eye. With only `getItem()` and no matching texture file, the test eye displayed a missing-texture pattern. The vanilla Eye of Ender is unchanged.
