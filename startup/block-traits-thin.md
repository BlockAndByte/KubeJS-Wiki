---
layout: wiki
title: "Give a block a half-height collision box"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_thin').fullBlock(false).box(0, 0, 0, 16, 8, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_thin'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-thin ' + (state.isCollisionShapeFullBlock(level, pos)))
  } catch (e) { console.info('STARTFAIL block-traits-thin ' + e) }
})
```

## What it does

Sets a box from Y = 0 to Y = 8. The resulting collision shape no longer fills the entire block.
