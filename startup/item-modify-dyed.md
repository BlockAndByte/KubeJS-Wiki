---
layout: wiki
title: "Set a default leather dye"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:leather_leggings', item => {
    item.setDyedColor(0x12AB34)
  })
})
```

## What it does

New leather leggings store dye color `#12AB34`.
