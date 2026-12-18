---
title: Set vertical velocity after landing
topic_id: core.startup.block-hook-velocity
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-velocity.example
section: Startup scripts
related:
  - core.startup.block-hook-placement
  - core.startup.block-hook-bouncy
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_velocity with the settings below.
	// Velocity, y velocity, z velocity.
	event.create('kubejs:block_hook_velocity').afterFallenOn(ctx => ctx.setVelocity(0, 0.75, 0))
})
```

## What it does

The landing callback set vertical velocity to 0.75.
