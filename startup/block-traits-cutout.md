---
layout: wiki
title: "Check cutout block behavior"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Save the registration in the startup folder. Restart Minecraft after saving both scripts if you use the optional check below.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_traits_cutout').defaultCutout()
})
```

To check the registered block, save this second script in [`kubejs/server_scripts/`](../server/index.md) before restarting. Read the server log when the world loads.

```javascript
ServerEvents.loaded(event => {
  try {
    var id = 'kubejs:block_traits_cutout'
    var level = event.server.overworld()
    var pos = BlockPos.ZERO
    var block = Block.getBlock(id)
    var state = block.defaultBlockState()
    console.info('block-traits-cutout ' + (state.isSuffocating(level, pos) + ' / ' + state.isViewBlocking(level, pos) + ' / ' + state.isRedstoneConductor(level, pos)))
  } catch (e) { console.info('STARTFAIL block-traits-cutout ' + e) }
})
```

## What it does

The cutout preset disables suffocation, view blocking and redstone conduction in this state. Compare the [plain block](block-traits-plain.md). These are server checks, not a rendering test.
