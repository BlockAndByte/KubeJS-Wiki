---
title: Set blast resistance
topic_id: core.startup.block-resistance
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-resistance.example
section: Startup scripts
related:
  - core.startup.block-plate-time
  - core.startup.block-sound
  - core.startup.block-friction
  - core.startup.block-hardness
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_resistance with the settings below.
	event.create('kubejs:block_resistance').resistance(12)
})
```

## What it does

The registered block reports a blast resistance of 12.
