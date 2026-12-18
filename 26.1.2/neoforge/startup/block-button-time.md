---
title: Set a button press duration
topic_id: core.startup.block-button-time
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-button-time.example
section: Startup scripts
related:
  - core.startup.block-collision
  - core.startup.block-tool
  - core.startup.block-jump
  - core.startup.block-map
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_button_time with the settings below.
	event.create('kubejs:block_button_time', 'button').ticksToStayPressed(40)
})
```

## What it does

The registered button stores a press duration of 40 ticks.
