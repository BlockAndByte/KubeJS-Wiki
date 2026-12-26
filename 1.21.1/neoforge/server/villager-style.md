---
title: "Set the villager type for a biome"
topic_id: core.server.villager-style
kind: guide
folders:
  - server_scripts
examples:
  - core.server.villager-style.example1
---

Save this in `kubejs/server_scripts/villager-style.js`. Restart Minecraft and open a world.

## Syntax

`event.json(id, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'neoforge:data_maps/worldgen/biome/villager_types'` | The NeoForge map that assigns villager types to biomes. |
| `data` | `{ values: { 'minecraft:plains': { villager_type: 'minecraft:desert' } } }` | Each biome ID maps to a record containing its villager type. |

## Example

```javascript
// Add the biome entry after mods supply their data maps.
ServerEvents.generateData('after_mods', event => {
	// Write to the NeoForge villager type map and assign the desert style to plains.
	event.json('neoforge:data_maps/worldgen/biome/villager_types', {
		values: {
			'minecraft:plains': { villager_type: 'minecraft:desert' }
		}
	})
})
```

## What it does

The loaded map assigns the desert villager type to plains. The jungle entry still selects the jungle type.

## Issues

> On build 381, `event.setVillagerType('minecraft:plains', 'minecraft:desert')` failed because the biome registry was unavailable during `before_mods`, `after_mods` and `last`. The JSON example above supplies the entry directly.
