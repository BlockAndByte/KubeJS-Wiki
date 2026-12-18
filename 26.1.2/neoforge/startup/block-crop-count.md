---
title: Set the harvest count
topic_id: core.startup.block-crop-count
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-count.example
section: Startup scripts
related:
  - core.startup.block-crop-soil
  - core.startup.block-crop-growth
  - core.startup.block-crop-item
  - core.startup.block-crop-beetroot
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_count with the settings below.
	// crop: drop, chance. event.create: ID, builder type.
	event.create('kubejs:block_crop_count', 'crop').crop('minecraft:potato', 3).noSeeds()
})
```

## What it does

A mature crop dropped three potatoes without seeds.
