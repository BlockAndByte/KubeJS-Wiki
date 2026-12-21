---
title: "Remove a placed feature by ID"
topic_id: core.startup.remove-feature-id
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-feature-id.example1
---

Save this in `kubejs/startup_scripts/remove-feature-id.js`. Restart the server.

## Syntax

`event.removeFeatureById(biome, step, ids)` limits the removal to the specified biome and generation step.

## Example

```javascript
// Select the world generation removal event.
WorldgenEvents.remove(event => {
	// Specify the forest biome, underground ore step and placed feature IDs.
	event.removeFeatureById('minecraft:forest','underground_ores',['minecraft:ore_diamond'])
})
```

## What it does

The regular diamond feature disappeared from the forest settings. The large diamond feature remained, as did the regular one in plains. This changes generation settings for new terrain.
