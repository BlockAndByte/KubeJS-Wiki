---
layout: wiki
title: "Allow farmers to plant seeds"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_crop_plant', 'crop').farmersCanPlant()
})
```

## What it does

The generated seed item belongs to `minecraft:villager_plantable_seeds`.
