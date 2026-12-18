---
title: Choose a crop harvest
topic_id: core.startup.block-crop-drop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-drop.example
section: Startup scripts
related:
  - core.startup.block-crop-plant
  - core.startup.block-crop-age
  - core.startup.block-crop-static
  - core.startup.block-crop-no-seeds
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_drop with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_drop', 'crop').crop('minecraft:carrot')
})
```

## What it does

The mature crop’s drops include a carrot and its own seeds.
