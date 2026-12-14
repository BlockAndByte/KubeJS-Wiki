---
layout: wiki
title: "Set block entity data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:orange_shulker_box', item => {
    item.setBlockEntityData('minecraft:shulker_box', { CustomName: 'Garden' })
  })
})
```

## What it does

The orange shulker box item’s block entity data includes the stored custom name `Garden`.
