---
title: "Remove placed features from every biome"
topic_id: core.startup.remove-every-feature
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-every-feature.example1
---

Save this in `kubejs/startup_scripts/remove-every-feature.js`. Restart the server.

## Syntax

`event.removeAllFeatures()` removes placed features across all biomes. Use a disposable world.

## Example

```javascript
// Handle world generation removals.
WorldgenEvents.remove(event=>{
	// Remove every placed feature in every biome.
	event.removeAllFeatures()
})
```

## What it does

This removes all placed features from biome generation settings. All 64 registered biomes had empty feature lists. Test in a separate world before using such a broad change.
