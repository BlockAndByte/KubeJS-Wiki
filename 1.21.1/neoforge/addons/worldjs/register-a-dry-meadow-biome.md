---
title: "Register a dry meadow biome"
topic_id: addon.worldjs.register-a-dry-meadow-biome
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.register-a-dry-meadow-biome.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_register-a-dry-meadow-biome.js`. Restart Minecraft.

## Syntax

`temperature(value)` and `downfall(value)` set climate values. `withoutPrecipitation()` disables precipitation. Color values are hexadecimal RGB.

## Example

```javascript
// Register a biome with the server registry callback.
ServerEvents.registry('worldgen/biome', event => {
	// Set the climate and colors of a dry meadow.
	event.create('kubejs:dry_meadow')
		.temperature(1.5)
		.downfall(0.125)
		.withoutPrecipitation()
		.fogColor(0xeeeeee)
		.waterColor(0x112233)
		.waterFogColor(0x334455)
		.skyColor(0xabcdef)
		.foliageColor(0x228833)
		.grassColor(0x44aa66)
		.creatureSpawnProbability(0.25)
		// Set the category, entity, weight, minimum and maximum herd sizes.
		.addSpawn('creature', 'minecraft:cow', 10, 2, 4)
		// Set the cow's spawn charge and local energy budget.
		.addMobCharge('minecraft:cow', 1, 3)
})
```

## What it does

The registry contained the new biome with the selected colors, climate and a creature spawn entry. Registration alone does not place the biome in the Overworld.
