---
title: "Remove ore by block in one biome"
topic_id: core.startup.remove-ore
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.remove-ore.example1
---

Save this in `kubejs/startup_scripts/remove-ore.js`. Restart the server.

```javascript
// Select the world generation removal event.
WorldgenEvents.remove(event => {
	event.removeOres(settings => {
		settings.biomes='minecraft:birch_forest'
		settings.blocks='minecraft:diamond_ore'
	})
})
```

## What it does

In the birch forest generation settings the regular diamond feature disappeared while the middle iron feature remained.
