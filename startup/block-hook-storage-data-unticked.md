---
layout: wiki
title: "Check a block without ticking"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_unticked`. Right-click it while holding stone and check the server log.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_data_unticked')
    .blockEntity(info => {
      info.initialData({})
    })
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const result = String(be.getBlockState().getTicker(be.getLevel(), be.getType()) == null)
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Creates a block entity without enabling ticking. Its server ticker is absent, so the null check returns `true`.
