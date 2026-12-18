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
  - core.startup.block-plate-time
  - core.startup.block-wood-button
  - core.startup.block-type-button
  - core.startup.block-type-stairs
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_button_time with the settings below.
	// Give the entry its ID first, then select the builder type.
	event.create('kubejs:block_button_time', 'button').ticksToStayPressed(40)
})
```

## What it does

The registered button stores a press duration of 40 ticks.
