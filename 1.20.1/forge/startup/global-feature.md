---
title: "Remove a placed feature across biomes"
topic_id: core.startup.global-feature
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.global-feature.example1
---

Save this in `kubejs/startup_scripts/global-feature.js`. Restart the server.

## Syntax

`event.removeFeatureById(step, ids)` has no biome restriction. The forest filter limits the printed information only.

## Example

```javascript
// Handle world generation removals.
WorldgenEvents.remove(event=>{
	// Print the underground ore step for forest before removal.
	event.printFeatures('underground_ores','minecraft:forest')
	// Pass the generation step and a list of feature IDs to remove across biomes.
	event.removeFeatureById('underground_ores',['minecraft:ore_diamond'])
	// Print the same step and biome after removal.
	event.printFiltered('underground_ores','minecraft:forest')
})
```

## What it does

The two-argument call removed the standard diamond ore feature in both forest and plains. The separate large diamond ore feature stayed in place. The forest filter in the print calls limits only the log output.
