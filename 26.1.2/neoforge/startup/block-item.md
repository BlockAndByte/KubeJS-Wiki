---
title: Configure a block item
topic_id: core.startup.block-item
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-item.example
section: Startup scripts
related:
  - core.startup.block-instrument
  - core.startup.block-traits-join
  - core.startup.block-copy
  - core.startup.block-box
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_item with the settings below.
	event.create('kubejs:block_item').item(item => item.maxStackSize(16))
})
```

## What it does

Sets the corresponding block item’s stack limit to 16.
