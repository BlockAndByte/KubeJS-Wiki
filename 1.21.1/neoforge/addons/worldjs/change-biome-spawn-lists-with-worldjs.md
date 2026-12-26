---
title: "Change biome spawn lists with WorldJS"
topic_id: addon.worldjs.change-biome-spawn-lists-with-worldjs
kind: guide
addon_id: worldjs
section: Addons
folders:
  - server_scripts
examples:
  - addon.worldjs.change-biome-spawn-lists-with-worldjs.example1
---

Requires [WorldJS 1.1.1](overview.md).

Save this in `kubejs/server_scripts/worldjs_change-biome-spawn-lists-with-worldjs.js`. Restart Minecraft.

## Syntax

`event.create(id, type).biomes(ids).spawns(entries)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:desert_herds'` | Registry name for the new entry. |
| `type` | `'kubejs:add_spawns'` | Selects the builder type. |
| `ids` | `['minecraft:desert']` | Biome IDs affected by the change. |
| `entries` | `[{ entityType: 'minecraft:cow', weight: 11, minCount: 2, maxCount: 4 }]` | Spawn entries assigned to the biome. |

`event.create(id, type).biomes(ids).entityTypes(ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:plains_herds'` | Registry name for the new entry. |
| `type` | `'kubejs:remove_spawns'` | Selects the builder type. |
| `biomes.ids` | `['minecraft:plains']` | Biome IDs affected by the change. |
| `entityTypes.ids` | `['minecraft:cow']` | Entity types affected by the change. |

`biomes(ids)` selects biomes. `spawns(entries)` adds weighted groups. `entityTypes(ids)` selects which mobs to remove.

## Example

```javascript
// Change natural cow herds in two biomes.
ServerEvents.registry('neoforge:biome_modifier', event => {
	// Supply a modifier ID and the spawn addition type.
	event.create('kubejs:desert_herds', 'kubejs:add_spawns')
		.biomes(['minecraft:desert'])
		.spawns([{
			entityType: 'minecraft:cow',
			weight: 11,
			minCount: 2,
			maxCount: 4
		}])
	// Supply a separate ID and the spawn removal type.
	event.create('kubejs:plains_herds', 'kubejs:remove_spawns')
		.biomes(['minecraft:plains'])
		.entityTypes(['minecraft:cow'])
})
```

## What it does

Desert settings contained a cow group of two to four with weight 11. Plains lost cows and forests retained them. This inspects the biome settings without waiting for random spawns.

## Issues

> **Spawn costs on NeoForge 21.1.268** The biome filter worked for the spawn lists above. In a separate check, a cow cost registered for the desert also affected the forest. Removing pig costs in the forest also cleared the desert cost. Avoid relying on biome-specific cost changes in this build.
