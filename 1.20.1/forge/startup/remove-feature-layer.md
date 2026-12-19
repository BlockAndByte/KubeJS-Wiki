---
title: "Clear a generation step in one biome"
topic_id: core.startup.remove-feature-layer
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-feature-layer.example1
---

Save this in `kubejs/startup_scripts/remove-feature-layer.js`. Restart the server.

```javascript
// Select the world generation removal event.
WorldgenEvents.remove(event => {
	// Choose the desert biome and underground ore generation step.
	event.removeAllFeatures('minecraft:desert','underground_ores')
})
```

## What it does

The desert lost its regular diamond feature but retained other features. Omitting the step on the taiga call left zero features in that biome.
