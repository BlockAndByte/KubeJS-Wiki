---
title: "Add a spawn entry using a string"
topic_id: core.startup.spawn-string
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.spawn-string.example1
---

Save this in `kubejs/startup_scripts/spawn-string.js`. Restart the server.

## Syntax

`event.addSpawn(biome, category, entry)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `biome` | `'minecraft:forest'` | Biome whose spawn list receives the new entry. |
| `category` | `'creature'` | Spawn group in which to register the entity. |
| `entry` | `'minecraft:mooshroom*(2-4):37'` | Spawn rule to append to that biome. |

`event.addSpawn(category, entity)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `category` | `'creature'` | Spawn group in which to register the entity. |
| `entity` | `'minecraft:pig*(1-2):11'` | Entity type affected by the spawn rule. |

`event.addSpawn(biome, category, entry)` accepts the mob ID, minimum and maximum group sizes and weight in the last string. The two-argument call omits the biome.

## Example

```javascript
// Register a world generation addition callback.
WorldgenEvents.add(event => {
	// Set the biome, creature category and mooshroom group sizes and weight.
	event.addSpawn('minecraft:forest','creature','minecraft:mooshroom*(2-4):37')
	// Use the creature category and pig group sizes and weight without restricting the biome.
	event.addSpawn('creature','minecraft:pig*(1-2):11')
})
```

## What it does

The string gives the entity ID, minimum and maximum group sizes, and weight. The forest received mooshrooms in groups of two to four at weight 37. The second call added pigs in groups of one to two at weight 11 in both forest and plains. The isolated test cleared the existing spawn lists first. This example leaves existing entries intact.

## Issues

> In this Forge build, a startup error from `addOre()` or `addLake()` can mention `WorldgenEvents.add`. The two `addSpawn()` calls above worked. If the error appears, check the [limits on adding world features](report-features.md#adding-features) before changing the spawn string.
