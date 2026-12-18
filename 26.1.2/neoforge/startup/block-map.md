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
  - core.startup.block-jump
  - core.startup.block-speed
  - core.startup.block-dynamic-map
  - core.startup.block-resistance
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_map with the settings below.
	event.create('kubejs:block_map').mapColor('grass')
})
```

## What it does

The default state reports the grass map color, `8368696`.
