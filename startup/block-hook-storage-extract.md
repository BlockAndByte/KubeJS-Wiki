---
layout: wiki
title: "Extract from attached storage"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_extract`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_extract')
    .blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const inv = be.inventoryWrappers.get('garden')
      inv.setStackInSlot(0, Item.of('6x minecraft:stick'))
      const taken = inv.extractItem(0, 2, false)
      const result = String(taken.getCount() + ' / ' + inv.getStackInSlot(0).getCount())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Takes two sticks from a stack of six. The log shows `2 / 4` for the extracted and remaining counts.
