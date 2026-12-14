---
layout: wiki
title: "Insert into attached storage"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_insert`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_insert')
    .blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const inv = be.inventoryWrappers.get('garden')
      inv.setStackInSlot(0, Item.of('60x minecraft:stick'))
      const rest = inv.insertItem(0, Item.of('6x minecraft:stick'), false)
      const result = String(rest.getCount() + ' / ' + inv.getStackInSlot(0).getCount())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Offers six sticks to a stack of 60. The log shows `2 / 64` for the remainder and final count.
