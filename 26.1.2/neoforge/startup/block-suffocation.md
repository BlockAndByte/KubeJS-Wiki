---
title: Disable block suffocation
topic_id: core.startup.block-suffocation
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-suffocation.example
section: Startup scripts
related:
  - core.startup.block-drop
  - core.startup.block-solid
  - core.startup.block-conduction
  - core.startup.block-water
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_suffocation with the settings below.
	event.create('kubejs:block_suffocation').suffocating(false)
})
```

## What it does

The default state returns `false` for the suffocation check.
