---
layout: wiki
title: "Read the inventory stack list"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_tx_stacks`. Right-click it while holding stone and check the server log. Each click resets the example value, so use a disposable block.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_tx_stacks')
    .blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const inv = be.inventoryWrappers.get('garden')
      inv.setStackInSlot(0, Item.of('3x minecraft:stick'))
      const result = String(inv.stacks().size() + ' / ' + inv.stacks().get(0).getCount())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Reads the six entries in the inventory’s stack list. The first contains three sticks, so the log shows `6 / 3`.
