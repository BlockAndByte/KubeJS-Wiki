---
layout: wiki
title: "Set initial damage"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:wooden_hoe', item => {
    item.setDamage(6)
  })
})
```

## What it does

New wooden hoes start with six points of damage.
