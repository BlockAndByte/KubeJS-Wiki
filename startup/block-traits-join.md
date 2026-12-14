---
layout: wiki
title: "Combine two separate outline boxes"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_join').box(0, 0, 0, 4, 16, 4).box(12, 0, 12, 16, 16, 16)
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_join'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-join ' + (state.getShape(level, pos).toAabbs().size()))
  } catch (e) { console.info('STARTFAIL block-traits-join ' + e) }
})
```

## What it does

Places two narrow posts at opposite corners. The outline contains two separate boxes.
