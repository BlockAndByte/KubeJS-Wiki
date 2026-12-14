---
layout: wiki
title: "Change nutrition and saturation"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:beetroot', item => {
    item.setFood(5, 0.5)
  })
})
```

## What it does

Beetroot has 5 nutrition and 5 saturation points after applying a 0.5 saturation modifier.
