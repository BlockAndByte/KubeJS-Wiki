---
title: Bounce after landing
topic_id: core.startup.block-hook-bounce
kind: guide
folders:
  - startup_scripts
examples:
  - core.startup.block-hook-bounce.example
section: Startup scripts
related:
  - core.startup.block-hook-replace
  - core.startup.block-hook-mirror
  - core.startup.block-hook-property
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
// Target the block registry and use the callback to register entries.
StartupEvents.registry('block', event => {
	// Register kubejs:block_hook_bounce with the settings below.
	event.create('kubejs:block_hook_bounce').afterFallenOn(ctx => ctx.bounce(0.5))
})
```

## What it does

The callback changed vertical velocity from −1 to 0.5.
