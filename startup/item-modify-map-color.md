---
layout: wiki
title: "Set a default map color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:filled_map', item => {
    item.setMapItemColor(0x12AB34)
  })
})
```

## What it does

The filled map’s color component stores `#12AB34` as `1223476`.
