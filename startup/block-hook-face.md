---
layout: wiki
title: "Read the clicked face"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  const P = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties')
  event.create('kubejs:block_hook_face').property(P.LIT).defaultState(ctx => ctx.set(P.LIT, false))
    .placementState(ctx => {
      if (ctx.getClickedFace().name() === 'UP') ctx.set(P.LIT, true)
    })
})
```

## What it does

The upper face matched the condition. The placement callback changed `lit` from `false` to `true`. This example checks the state property only.
