---
title: Remove a block collision shape
topic_id: core.startup.block-collision
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-collision.example
section: Startup scripts
related:
  - core.startup.register-a-light-emitting-block
  - core.startup.block-unbreakable
  - core.startup.block-tool
  - core.startup.block-button-time
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Register the content below during startup.
StartupEvents.registry('block', event => {
	// Register kubejs:block_collision with the settings below.
	event.create('kubejs:block_collision').noCollision()
})
```

## What it does

The default state has an empty collision shape.
