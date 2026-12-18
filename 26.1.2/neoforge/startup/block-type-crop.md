---
title: Register a crop
topic_id: core.startup.block-type-crop
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-type-crop.example
section: Startup scripts
related:
  - core.startup.block-type-button
  - core.startup.block-type-cardinal
  - core.startup.block-type-door
  - core.startup.block-type-falling
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_type_crop with the settings below.
	event.create('kubejs:block_type_crop', 'crop')
})
```

## What it does

Registers `kubejs:block_type_crop` with the following state properties — `age`. The seed item is `kubejs:block_type_crop_seeds`. There is no item under the block’s own ID.
