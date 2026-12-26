---
title: Set a biome villager type
topic_id: core.server.set-a-biome-villager-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.set-a-biome-villager-type.example
section: Server scripts
related:
  - core.server.data-compost
  - core.server.set-a-copper-oxidation-target
  - core.server.set-a-copper-waxing-target
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`event.json(path, data)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `path` | `'neoforge:data_maps/worldgen/biome/villager_types'` | Location of the resource or file. |
| `data` | `{ values: { 'minecraft:plains': 'minecraft:desert' } }` | JSON contents of the resource. |

`ServerEvents.generateData(stage, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `stage` | `'after_mods'` | Selects the generation stage. |
| `callback` | `event => { … }` | Runs when `ServerEvents.generateData` fires. |

`event.json(path, data)` writes the NeoForge data map. Each key under `values` is a biome ID and each value is a villager type.

`event.json('neoforge:data_maps/worldgen/biome/villager_types', { values: { 'minecraft:plains': 'minecraft:desert' } })` ID, data.

## Example

```javascript
// Generate the data files configured below.
// Phase, generation callback.
ServerEvents.generateData('after_mods', event => {
	// Generate the JSON resource at the supplied path.
	// ID, data.
	event.json('neoforge:data_maps/worldgen/biome/villager_types', {
		values: { 'minecraft:plains': 'minecraft:desert' }
	})
})
```

## What it does

Maps the plains biome to the desert villager type.

## Issues

> Calling `event.setVillagerType()` in `after_mods` reports a missing biome registry on this release. Generating the NeoForge data-map JSON as shown above loads the entry successfully.
