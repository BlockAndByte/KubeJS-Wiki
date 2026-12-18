---
title: Use carrot crop outlines
topic_id: core.startup.block-crop-carrot
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-carrot.example
section: Startup scripts
related:
  - core.startup.block-crop-item
  - core.startup.block-crop-beetroot
  - core.startup.block-crop-potato
  - core.startup.block-crop-wheat
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_carrot with the settings below.
	// age: stage, shape callback. event.create: ID, builder type.
	event.create('kubejs:block_crop_carrot', 'crop').age(7, shapes => shapes.carrot())
})
```

## What it does

The carrot outline starts at 2 of 16 units high and reaches 9 of 16 at the final age.
