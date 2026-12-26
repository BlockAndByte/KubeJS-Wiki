---
title: "Remove a placed feature by ID"
topic_id: core.startup.remove-feature-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-feature-id.example1
---

Choose the form that fits your script. Run the examples separately.

## Limit the change to one biome

Save this in `kubejs/startup_scripts/remove-feature-id.js`. Restart the server.

### Syntax

`event.removeFeatureById(biome, step, ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `biome` | `'minecraft:forest'` | Biome in which to remove the selected features. |
| `step` | `'underground_ores'` | Generation step to edit. |
| `ids` | `['minecraft:ore_diamond']` | Placed features to remove. |

`event.removeFeatureById(biome, step, ids)` limits the removal to the specified biome and generation step.

### Example

```javascript
// Select the world generation removal event.
WorldgenEvents.remove(event => {
	// Specify the forest biome, underground ore step and placed feature IDs.
	event.removeFeatureById('minecraft:forest','underground_ores',['minecraft:ore_diamond'])
})
```

### What it does

The regular diamond feature disappeared from the forest settings. The large diamond feature remained, as did the regular one in plains. This changes generation settings for new terrain.

## Remove a placed feature across biomes

Save this in `kubejs/startup_scripts/global-feature.js`. Restart the server.

### Syntax

`event.removeFeatureById(step, ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `step` | `'underground_ores'` | Generation step to edit. |
| `ids` | `['minecraft:ore_diamond']` | Placed features to remove. |

`event.removeFeatureById(step, ids)` has no biome restriction. The forest filter limits the printed information only.

### Example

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

### What it does

The two-argument call removed the standard diamond ore feature in both forest and plains. The separate large diamond ore feature stayed in place. The forest filter in the print calls limits only the log output.

## Compare generation features before and after filtering

Save the following script before starting Minecraft. Restart after changing startup scripts.

`kubejs/startup_scripts/feature-logs.js`

### Syntax

`event.removeFeatureById(step, ids)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `step` | `'underground_ores'` | Generation step to edit. |
| `ids` | `['minecraft:ore_diamond']` | Placed features to remove. |

`event.removeFeatureById(step, ids)` has no biome restriction. The forest filter limits the printed information only.

### Example

```javascript
// Compare generation features before and after filtering.
WorldgenEvents.remove(event => {
	// Compare generation features before and after filtering.
	event.printFeatures('underground_ores', 'minecraft:forest')
	// Compare generation features before and after filtering.
	event.removeFeatureById('underground_ores', ['minecraft:ore_diamond'])
	// Compare generation features before and after filtering.
	event.printFiltered('underground_ores', 'minecraft:forest')
})
```

### What it does

Use `event.printFeatures('underground_ores', 'minecraft:forest')` for the original list and `event.printFiltered('underground_ores', 'minecraft:forest')` for the resulting list. Both headings in the startup log are identical. The original list appeared first.
