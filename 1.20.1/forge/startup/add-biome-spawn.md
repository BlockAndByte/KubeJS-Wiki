---
title: "Add a biome spawn"
topic_id: core.startup.add-biome-spawn
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.add-biome-spawn.example1
---

Save this in `kubejs/startup_scripts/add-biome-spawn.js`. Restart the server.

## Syntax

`event.addSpawn(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `spawn => { … }` | Defines the spawn rule to add to the selected biomes. |

`event.addSpawn(callback)` supplies spawn settings. Weight affects relative selection and the two counts bound the group size.

## Example

```javascript
// Change biome spawn settings.
WorldgenEvents.add(event => {
	// Add one creature spawn entry.
	event.addSpawn(spawn => {
		spawn.biomes = 'minecraft:forest'
		spawn.entity = 'minecraft:mooshroom'
		spawn.weight = 37
		spawn.minCount = 2
		spawn.maxCount = 5
	})
})
```

## What it does

The forest creature list gained a mooshroom entry with weight 37 and group sizes from two to five. Weight is a relative selection value. The check read the biome table and did not measure spawn frequency.
