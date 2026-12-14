---
layout: wiki
title: "Change default firework duration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
ItemEvents.modification(event => {
  event.modify('minecraft:firework_rocket', item => {
    item.setFireworks({ flight_duration: 2, explosions: [] })
  })
})
```

## What it does

The default firework rocket stores a flight duration of 2.
