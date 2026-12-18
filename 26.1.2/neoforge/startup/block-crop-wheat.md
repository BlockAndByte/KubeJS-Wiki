---
title: Use wheat crop outlines
topic_id: core.startup.block-crop-wheat
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-wheat.example
section: Startup scripts
related:
  - core.startup.block-crop-carrot
  - core.startup.block-crop-potato
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_wheat with the settings below.
	event.create('kubejs:block_crop_wheat', 'crop').age(7, shapes => shapes.wheat())
})
```

## What it does

The wheat outline starts at 2 of 16 units high and reaches 16 of 16 at the final age.
