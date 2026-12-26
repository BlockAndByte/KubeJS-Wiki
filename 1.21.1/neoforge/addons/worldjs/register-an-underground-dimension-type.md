---
title: "Register an underground dimension type"
topic_id: addon.worldjs.register-an-underground-dimension-type
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.register-an-underground-dimension-type.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_register-an-underground-dimension-type.js`. Restart Minecraft.

## Syntax

`create(id)` registers the type. `minY` and `height` define its vertical range. `logicalHeight` sets a separate logical limit. `fixedTime` fixes the time of day.

## Example

```javascript
// Register a dimension type using the supplied callback.
ServerEvents.registry('dimension_type', event => {
	// Define the environmental rules for an underground dimension.
	event.create('kubejs:underground')
		.ambientLight(0.25)
		.coordinateScale(2)
		.fixedTime(6000)
		.minY(-32)
		.height(256)
		.logicalHeight(192)
		.disableBeds()
		.disableRespawnAnchors()
		.noRaids()
		.safeForPiglins()
		.unnatural()
		.withCeiling()
		.withNoSkyLight()
		.monsterSpawnBlockLightLimit(4)
		.effects('minecraft:the_nether')
})
```

## What it does

The type registered with a minimum Y of −32, a height of 256 and a logical height of 192. Its ceiling was enabled and skylight, raids, beds and respawn anchors were disabled. A dimension type alone does not create a world.
