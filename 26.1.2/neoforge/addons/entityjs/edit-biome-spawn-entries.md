---
title: Edit biome spawn entries
topic_id: addon.entityjs.edit-biome-spawn-entries
kind: guide
addon_id: entityjs
folders:
  - server_scripts
examples:
  - addon.entityjs.edit-biome-spawn-entries.example
section: Addons
---

Put this example in `kubejs/server_scripts/`.

## Syntax

`event.addSpawn(type, biomes, weight, minGroup, maxGroup)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:pig'` | Type of mob affected by the biome spawn change. |
| `biomes` | `['minecraft:desert']` | Biomes whose spawn lists should change. |
| `weight` | `7` | Relative frequency within the spawn category. |
| `minGroup` | `2` | Smallest group that can spawn. |
| `maxGroup` | `3` | Largest group that can spawn. |

`event.removeSpawn(type, biomes)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `type` | `'minecraft:pig'` | Type of mob affected by the biome spawn change. |
| `biomes` | `['minecraft:plains']` | Biomes whose spawn lists should change. |

`event.addSpawn(type, biomes, weight, minGroup, maxGroup)` adds a weighted entry with group sizes from two to three. `event.removeSpawn(type, biomes)` drops the entry from the selected biomes.

## Example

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

## What it does

Registers a pig spawn entry with weight 7 in deserts and removes pigs from the plains spawn list. These changes were verified in the loaded biome tables.
