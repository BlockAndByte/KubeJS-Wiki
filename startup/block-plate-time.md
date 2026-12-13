---
layout: wiki
title: "Set a pressure plate interval"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_plate_time', 'pressure_plate').ticksToStayPressed(30)
})
```

## What it does

The registered pressure plate reports a pressed interval of 30 ticks.
