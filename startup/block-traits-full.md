---
layout: wiki
title: "Check collision with fullBlock disabled"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_full').fullBlock(false)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_full'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-full ' + (state.isCollisionShapeFullBlock(level, pos)))
  } catch (e) { console.info('STARTFAIL block-traits-full ' + e) }
})
```

## What it does

Calling `fullBlock(false)` alone leaves the default collision shape a full cube. To change the shape, supply a [smaller box](block-traits-thin.md).
