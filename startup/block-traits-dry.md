---
layout: wiki
title: "Check a block without waterlogging"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_dry').opaque(true)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_dry'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-dry ' + (block.getBlockBuilder().canBeWaterlogged()))
  } catch (e) { console.info('STARTFAIL block-traits-dry ' + e) }
})
```

## What it does

The ordinary block builder reports `false` for waterlogging. Compare the [waterloggable block](block-traits-water.md).
