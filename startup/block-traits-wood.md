---
layout: wiki
title: "Check the wooden door type"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_wood', 'door').wooden()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_wood'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-wood ' + (block.type().name()))
  } catch (e) { console.info('STARTFAIL block-traits-wood ' + e) }
})
```

## What it does

Registers a door with `wooden()` and reads its block set type. The server reports `oak`.
