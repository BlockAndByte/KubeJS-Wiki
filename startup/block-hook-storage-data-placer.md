---
layout: wiki
title: "Check for a missing block placer"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_placer`. Right-click it while holding stone and check the server log.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_data_placer')
    .blockEntity(info => {
      info.initialData({})
    })
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const result = String(be.getPlacer() == null)
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Checks whether a block placed without a player has a placer. The log shows `true` for the null check. Use this guard before reading player properties.
