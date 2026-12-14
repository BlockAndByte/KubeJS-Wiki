---
layout: wiki
title: "Check for an empty collision shape"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_empty').noCollision()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_empty'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-empty ' + (state.getCollisionShape(level, pos).isEmpty()))
  } catch (e) { console.info('STARTFAIL block-traits-empty ' + e) }
})
```

## What it does

Registers a block with `noCollision()` and checks its default collision shape. The empty-shape check returns `true`.
