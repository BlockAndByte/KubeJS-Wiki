---
layout: wiki
title: "Change default rarity"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:prismarine_shard', item => {
    item.setRarity('epic')
  })
})
```

## What it does

Prismarine shards report `EPIC` rarity.
