---
layout: wiki
title: "Set vertical velocity after landing"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_velocity').afterFallenOn(ctx => ctx.setVelocity(0, 0.75, 0))
})
```

## What it does

The landing callback set vertical velocity to 0.75.
