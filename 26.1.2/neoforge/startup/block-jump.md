---
title: Set a jump factor
topic_id: core.startup.block-jump
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-jump.example
section: Startup scripts
related:
  - core.startup.block-tool
  - core.startup.block-button-time
  - core.startup.block-map
  - core.startup.block-speed
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_jump with the settings below.
	event.create('kubejs:block_jump').jumpFactor(1.4)
})
```

## What it does

Sets the jump factor to approximately 1.4.
