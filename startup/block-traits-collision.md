---
layout: wiki
title: "Read the collision height of a low block"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_collision').box(0, 0, 0, 16, 4, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_collision'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-collision ' + (state.getCollisionShape(level, pos).bounds().maxY))
  } catch (e) { console.info('STARTFAIL block-traits-collision ' + e) }
})
```

## What it does

A four-unit-high box produces a collision shape whose upper face is a quarter of a block above its base.
