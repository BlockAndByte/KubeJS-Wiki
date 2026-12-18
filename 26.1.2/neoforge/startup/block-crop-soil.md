---
title: Set a crop survival rule
topic_id: core.startup.block-crop-soil
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-soil.example
section: Startup scripts
related:
  - core.startup.block-crop-no-seeds
  - core.startup.block-crop-shape
  - core.startup.block-crop-growth
  - core.startup.block-crop-count
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_soil with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_soil', 'crop').survive(() => true)
})
```

## What it does

The callback accepted the test position where a default crop failed its survival check. This rule always returns `true`.
