---
title: Set a pressure plate interval
topic_id: core.startup.block-plate-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-plate-time.example
section: Startup scripts
related:
  - core.startup.block-map
  - core.startup.block-speed
  - core.startup.block-sound
  - core.startup.block-resistance
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_plate_time with the settings below.
	event.create('kubejs:block_plate_time', 'pressure_plate').ticksToStayPressed(30)
})
```

## What it does

The registered pressure plate reports a pressed interval of 30 ticks.
