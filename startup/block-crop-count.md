---
layout: wiki
title: "Set the harvest count"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_crop_count', 'crop').crop('minecraft:potato', 3).noSeeds()
})
```

## What it does

A mature crop dropped three potatoes without seeds.
