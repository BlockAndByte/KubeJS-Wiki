---
layout: wiki
title: "Check an inventory attachment filter"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_filter`. Right-click it while holding stone and check the server log.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_filter')
    .blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const inv = be.inventoryWrappers.get('garden')
      const result = String(inv.isItemValid(0, Item.of('minecraft:stick')) + ' / ' + inv.isItemValid(0, Item.of('minecraft:stone')))
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Checks sticks and stone against the first slot’s filter. The log shows `true / false`.
