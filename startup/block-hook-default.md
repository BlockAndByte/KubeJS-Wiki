---
layout: wiki
title: "Choose a default block state"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  const P = Java.loadClass('net.minecraft.world.level.block.state.properties.BlockStateProperties')
  event.create('kubejs:block_hook_default').property(P.LIT).defaultState(ctx => ctx.set(P.LIT, true))
})
```

## What it does

The registered block starts with `lit` set to `true`. This checks the property value only.
