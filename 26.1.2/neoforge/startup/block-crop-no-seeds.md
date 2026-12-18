---
title: Omit seeds from mature crop drops
topic_id: core.startup.block-crop-no-seeds
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-no-seeds.example
section: Startup scripts
related:
  - core.startup.block-crop-drop
  - core.startup.block-crop-static
  - core.startup.block-crop-shape
  - core.startup.block-crop-soil
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_no_seeds with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_no_seeds', 'crop').crop('minecraft:carrot').noSeeds()
})
```

## What it does

A mature crop dropped one carrot and no seeds. The seed item remains registered.
