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

`event.create(id).temperature(value).downfall(value).withoutPrecipitation().fogColor(fogColor).waterColor(waterColor).waterFogColor(waterFogColor).skyColor(skyColor).foliageColor(foliageColor).grassColor(grassColor).creatureSpawnProbability(creatureSpawnProbability).addSpawn(category, entity, weight, minimum, maximum).addMobCharge(entity, charge, budget)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:dry_meadow'` | Registry name for the new entry. |
| `temperature.value` | `1.5` | Temperature assigned to the entry. |
| `downfall.value` | `0.125` | Precipitation level for the biome. |
| `fogColor` | `0xeeeeee` | Colour of the biome fog. |
| `waterColor` | `0x112233` | Colour of the water surface. |
| `waterFogColor` | `0x334455` | Fog colour when viewed from underwater. |
| `skyColor` | `0xabcdef` | Sky colour for this biome. |
| `foliageColor` | `0x228833` | Tint applied to foliage in the biome. |
| `grassColor` | `0x44aa66` | Tint applied to grass in the biome. |
| `creatureSpawnProbability` | `0.25` | Probability used when generating creature spawns. |
| `category` | `'creature'` | Spawn group in which to register the entity. |
| `addSpawn.entity` | `'minecraft:cow'` | Entity type affected by the spawn rule. |
| `weight` | `10` | Relative frequency within the spawn category. |
| `minimum` | `2` | Smallest group that can spawn. |
| `maximum` | `4` | Largest group that can spawn. |
| `addMobCharge.entity` | `'minecraft:cow'` | Entity type affected by the spawn rule. |
| `charge` | `1` | Cost for this entity when checking the spawn budget. |
| `budget` | `3` | Local spawn budget used with the mob’s charge. |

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
