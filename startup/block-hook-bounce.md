---
layout: wiki
title: "Bounce after landing"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_bounce').afterFallenOn(ctx => ctx.bounce(0.5))
})
```

## What it does

The callback changed vertical velocity from −1 to 0.5.
