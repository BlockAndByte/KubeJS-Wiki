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
  - core.startup.block-button-time
  - core.startup.block-wood-pressure-plate
  - core.startup.block-type-pressure-plate
  - core.startup.block-wood-button
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_plate_time with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_plate_time', 'pressure_plate').ticksToStayPressed(30)
})
```

## What it does

The registered pressure plate reports a pressed interval of 30 ticks.
