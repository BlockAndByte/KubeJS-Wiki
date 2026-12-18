---
title: Set a map color
topic_id: core.startup.block-map
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-map.example
section: Startup scripts
related:
  - core.startup.block-button-time
  - core.startup.block-jump
  - core.startup.block-speed
  - core.startup.block-plate-time
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_map with the settings below.
	event.create('kubejs:block_map').mapColor('grass')
})
```

## What it does

The default state reports the grass map color, `8368696`.
