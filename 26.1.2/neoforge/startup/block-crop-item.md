---
title: Skip the crop seed item
topic_id: core.startup.block-crop-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-crop-item.example
section: Startup scripts
related:
  - core.startup.block-crop-growth
  - core.startup.block-crop-count
  - core.startup.block-crop-beetroot
  - core.startup.block-crop-carrot
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_crop_item with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_crop_item', 'crop').noItem()
})
```

## What it does

No item was registered under the crop ID with the `_seeds` suffix.
