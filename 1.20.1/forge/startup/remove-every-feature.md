---
title: "Remove placed features by generation step or biome"
topic_id: core.startup.remove-every-feature
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-every-feature.example1
---

Choose the form that fits your script. Run the examples separately.

## Remove placed features from every biome

Save this in `kubejs/startup_scripts/remove-every-feature.js`. Restart the server.

### Syntax

`event.removeAllFeatures()`

Removes placed features across all biomes. Use a disposable world.

### Example

```javascript
// Handle world generation removals.
WorldgenEvents.remove(event=>{
	// Remove every placed feature in every biome.
	event.removeAllFeatures()
})
```

### What it does

This removes all placed features from biome generation settings. All 64 registered biomes had empty feature lists. Test in a separate world before using such a broad change.

## Clear a generation step in one biome

Save this in `kubejs/startup_scripts/remove-feature-layer.js`. Restart the server.

### Syntax

`event.removeAllFeatures(biome, step)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `biome` | `'minecraft:desert'` | Biome whose generation features should be cleared. |
| `step` | `'underground_ores'` | Generation step to clear in the selected biome. |

`event.removeAllFeatures(biome, step)` targets a generation step within one biome.

### Example

```javascript
// Select the world generation removal event.
WorldgenEvents.remove(event => {
	// Choose the desert biome and underground ore generation step.
	event.removeAllFeatures('minecraft:desert','underground_ores')
})
```

### What it does

The desert lost its regular diamond feature but retained other features. In a separate test, omitting the step for taiga left zero features in that biome.
