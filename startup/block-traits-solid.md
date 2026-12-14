---
layout: wiki
title: "Check a full opaque block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_solid').fullBlock(true).opaque(true)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_solid'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-solid ' + (state.canOcclude() + ' / ' + state.isCollisionShapeFullBlock(level, pos)))
  } catch (e) { console.info('STARTFAIL block-traits-solid ' + e) }
})
```

## What it does

The default state reports both occlusion and a full collision cube. The two `true` values appear in that order.
