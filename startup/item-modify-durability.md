---
layout: wiki
title: "Change the durability limit"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:golden_hoe', item => {
    item.setMaxDamage(505)
  })
})
```

## What it does

A golden hoe reports 505 maximum damage.
