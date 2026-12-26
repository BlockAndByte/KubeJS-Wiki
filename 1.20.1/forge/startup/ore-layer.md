---
title: "Choose a generation layer when removing ore"
topic_id: core.startup.ore-layer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.ore-layer.example1
---

Save this in `kubejs/startup_scripts/ore-layer.js`. Restart the server.

## Syntax

`event.removeOres(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `settings => { … }` | Selects ore features to remove during world generation. |

`event.removeOres(callback)` selects ores by block and biome. Check the generation step when comparing entries.

## Example

```javascript
// Apply changes while KubeJS removes world generation features.
WorldgenEvents.remove(event=>{
	// Configure one ore removal rule.
	event.removeOres(settings=>{
		// Look only in the underground ore layer.
		settings.worldgenLayer='underground_ores'
		// Restrict the rule to birch forest.
		settings.biomes='minecraft:birch_forest'
		// Match diamond ore.
		settings.blocks='minecraft:diamond_ore'
	})
})
```

## What it does

The birch forest lost its regular diamond ore feature and retained its middle iron feature. The same diamond filter on the vegetation layer in forest left its ore feature intact. These checks examined the loaded biome generation settings. A new removal configuration used `UNDERGROUND_ORES` and an unrestricted biome predicate. Its initial block filter rejected stone.
