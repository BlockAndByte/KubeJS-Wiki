---
layout: wiki
title: "Disable repair by combining"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:iron_shovel', item => {
    item.disableRepair()
  })
})
```

## What it does

The iron shovel reports `false` for combination repair.
