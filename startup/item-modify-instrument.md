---
layout: wiki
title: "Set a goat horn instrument"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:goat_horn', item => {
    item.setInstrument('minecraft:ponder_goat_horn')
  })
})
```

## What it does

The goat horn’s instrument component references `minecraft:ponder_goat_horn`.
