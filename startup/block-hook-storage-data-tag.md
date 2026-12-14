---
layout: wiki
title: "Read block entity update data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_data_tag`. Right-click it while holding stone and check the server log.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_data_tag')
    .blockEntity(info => {
      info.enableSync()
      info.initialData({ visits: 7 })
    })
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const result = String(be.getUpdateTag(be.getLevel().registryAccess()).toString())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Enables synchronization and reads the update tag. The log shows `{data:{visits:7.0d}}`. The initial JavaScript number is stored as a double inside `data`.
