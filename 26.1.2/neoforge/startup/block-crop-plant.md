---
title: Allow farmers to plant seeds
topic_id: core.startup.block-crop-plant
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-plant.example
section: Startup scripts
related:
  - core.startup.block-crop-age
  - core.startup.block-crop-drop
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_plant with the settings below.
	event.create('kubejs:block_crop_plant', 'crop').farmersCanPlant()
})
```

## What it does

The generated seed item belongs to `minecraft:villager_plantable_seeds`.
