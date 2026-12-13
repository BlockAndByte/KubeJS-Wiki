---
layout: wiki
title: "Set an item burn time"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_fuel').burnTime(200)
})
```

## What it does

The registered item reports a burn time of 200 ticks.
