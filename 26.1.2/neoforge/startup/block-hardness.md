---
title: Set block hardness
topic_id: core.startup.block-hardness
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hardness.example
section: Startup scripts
related:
  - core.startup.block-resistance
  - core.startup.block-friction
  - core.startup.block-falling-color
  - core.startup.block-tag
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hardness with the settings below.
	event.create('kubejs:block_hardness').hardness(4.5)
})
```

## What it does

Sets the default state’s destroy speed (hardness) to 4.5.
