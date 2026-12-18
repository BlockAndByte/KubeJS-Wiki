---
title: Define a half-height shape
topic_id: core.startup.block-box
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-box.example
section: Startup scripts
related:
  - core.startup.block-item
  - core.startup.block-copy
  - core.startup.block-box-units
  - core.startup.block-drop
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_box with the settings below.
	// X, minimum Y, minimum Z, maximum X, maximum Y, maximum Z.
	event.create('kubejs:block_box').box(0, 0, 0, 16, 8, 16)
})
```

## What it does

The box fills the footprint and reaches half a block high. The outline’s maximum Y is 0.5.
