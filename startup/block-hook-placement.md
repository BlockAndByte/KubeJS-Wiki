---
layout: wiki
title: "Set a property on placement"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  const P = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties')
  event.create('kubejs:block_hook_placement').property(P.LIT).defaultState(ctx => ctx.set(P.LIT, false))
    .placementState(ctx => ctx.set(P.LIT, true))
})
```

## What it does

The default state had `lit` off and the placement state had it on.
