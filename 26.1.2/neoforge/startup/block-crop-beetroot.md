---
title: Use beetroot crop outlines
topic_id: core.startup.block-crop-beetroot
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-beetroot.example
section: Startup scripts
related:
  - core.startup.block-crop-count
  - core.startup.block-crop-item
  - core.startup.block-crop-carrot
  - core.startup.block-crop-potato
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_beetroot with the settings below.
	event.create('kubejs:block_crop_beetroot', 'crop').age(3, shapes => shapes.beetroot())
})
```

## What it does

The beetroot outline starts at 2 of 16 units high and reaches 8 of 16 at the final age.
