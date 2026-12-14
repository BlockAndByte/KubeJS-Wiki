---
layout: wiki
title: "Set both lore lists"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:fire_charge', item => {
    item.setLore([Text.of('Garden')], [Text.of('Garden').gold()])
  })
})
```

## What it does

The raw lore contains `Garden`. The corresponding styled line has the gold color.
