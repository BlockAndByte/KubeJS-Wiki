---
layout: wiki
title: "Read storage dimensions"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_shape`. Right-click it while holding stone and check the server log.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_shape')
    .blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const inv = be.inventoryWrappers.get('garden')
      const result = String([inv.getWidth(), inv.getHeight(), inv.getSlots()].join(' / '))
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Reads width, height and slot count. Three columns and two rows give `3 / 2 / 6`.
