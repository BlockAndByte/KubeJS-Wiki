---
title: "Register texture layers on a living entity"
topic_id: addon.entityjs.register-texture-layers-on-a-living-entity
kind: guide
addon_id: entityjs
section: Addons
folders:
  - startup_scripts
examples:
  - addon.entityjs.register-texture-layers-on-a-living-entity.example1
---

Requires [EntityJS 1.5.4](overview.md).

Save this in `kubejs/startup_scripts/entityjs_register-texture-layers-on-a-living-entity.js`. Restart Minecraft.

## Syntax

`mob.newGeoLayer(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `layer => { … }` | Configures an additional layer on the animated model. |

`mob.newGlowingGeoLayer(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `layer => { … }` | Configures an additional layer on the animated model. |

`newGeoLayer(callback)` registers a regular layer. `newGlowingGeoLayer(callback)` configures a glowing layer. Supply matching geometry before displaying the mob.

## Example

```javascript
// Keep the layer registration counts for inspection.
global.layerInfo = { normal: 0, glowing: 0 }

// Set up two texture layers on a living entity.
StartupEvents.registry('entity_type', event => {
	// Supply the entity ID and living builder type.
	const mob = event.create('kubejs:layered_mob', 'entityjs:living')
	mob.setRenderType('cutout')
	mob.defaultDeathPose(false)
	mob.newGeoLayer(layer => {
		if (layer.getBuilder() == mob) global.layerInfo.normal++
		layer.textureResource(entity => 'minecraft:textures/entity/cow/cow.png')
		layer.preRender(context => {})
		layer.render(context => {})
	})
	mob.newGlowingGeoLayer(layer => {
		if (layer.getBuilder() == mob) global.layerInfo.glowing++
		layer.textureResource(entity => 'minecraft:textures/entity/cow/cow.png')
	})
})
```

## What it does

Both layer callbacks received the owning builder once on the client installation. This checks registration only. The empty render callbacks do not draw anything.

**Before spawning** Supply matching model and texture resources first. The client crashed while rendering a test mob without its geometry file. Registration and in-memory checks do not require rendering.
