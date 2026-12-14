---
layout: wiki
title: "Check occlusion with opaque disabled"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_opaque').opaque(false)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_opaque'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-opaque ' + (state.canOcclude()))
  } catch (e) { console.info('STARTFAIL block-traits-opaque ' + e) }
})
```

## What it does

Calls `opaque(false)` on a new block. Its default state still reports `true` from `canOcclude()`. For a tested non-occluding state, see [cutout occlusion](block-traits-occlusion.md).
