---
title: Choose a crop age limit
topic_id: core.startup.block-crop-age
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-age.example
section: Startup scripts
related:
  - core.startup.block-crop-plant
  - core.startup.block-crop-drop
  - core.startup.block-crop-static
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_age with the settings below.
	event.create('kubejs:block_crop_age', 'crop').age(5)
})
```

## What it does

The registered crop reports a maximum age of 5.
