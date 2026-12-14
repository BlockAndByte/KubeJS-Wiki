---
layout: wiki
title: "Set bucket entity data"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:salmon_bucket', item => {
    item.setBucketEntityData({ Health: 2 })
  })
})
```

## What it does

The salmon bucket stores health 2 in its bucket entity data.
