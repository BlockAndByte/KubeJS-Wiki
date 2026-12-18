---
title: Use potato crop outlines
topic_id: core.startup.block-crop-potato
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-potato.example
section: Startup scripts
related:
  - core.startup.block-crop-beetroot
  - core.startup.block-crop-carrot
  - core.startup.block-crop-wheat
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_potato with the settings below.
	event.create('kubejs:block_crop_potato', 'crop').age(7, shapes => shapes.potato())
})
```

## What it does

The potato outline starts at 2 of 16 units high and reaches 9 of 16 at the final age.
