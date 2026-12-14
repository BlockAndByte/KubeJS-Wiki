---
layout: wiki
title: "Clear damage resistance"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:netherite_scrap', item => {
    item.clearDamageResistance()
  })
})
```

## What it does

The damage resistance component is absent from a new netherite scrap stack.
