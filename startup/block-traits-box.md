---
layout: wiki
title: "Measure a half-height outline"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_box').box(0, 0, 0, 16, 8, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_box'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-box ' + (state.getShape(level, pos).bounds().maxY))
  } catch (e) { console.info('STARTFAIL block-traits-box ' + e) }
})
```

## What it does

A box ending at Y = 8 in the 16-unit model spans half a block. The maximum Y coordinate of the outline is `0.5`.
