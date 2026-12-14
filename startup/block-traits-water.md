---
layout: wiki
title: "Check for waterlogging support"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_water').waterlogged()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_water'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-water ' + (block.getBlockBuilder().canBeWaterlogged()))
  } catch (e) { console.info('STARTFAIL block-traits-water ' + e) }
})
```

## What it does

Registers a waterloggable block. Its builder reports `true` from `canBeWaterlogged()`. This checks support before any water is placed.
