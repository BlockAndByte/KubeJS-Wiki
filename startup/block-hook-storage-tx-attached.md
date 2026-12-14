---
layout: wiki
title: "Check for block entity attachments"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script. In a test world, place a fresh block in an empty space with `/setblock ~ ~ ~1 kubejs:block_hook_storage_tx_attached`. Right-click it while holding stone and check the server log.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hook_storage_tx_attached')
    .blockEntity(info => info.inventory('garden', ['up'], 3, 2, 'minecraft:stick'))
    .rightClick(ctx => {
      const be = ctx.getBlock().getEntity()
      const inv = be.inventoryWrappers.get('garden')
      const info = be.info
      const result = String(info.hasAnyAttachments())
      be.data.putString('last_check', result)
      console.info(result)
    })
})
```

## What it does

Checks the block entity configuration. The attached inventory makes `hasAnyAttachments()` return `true`.
