---
layout: wiki
title: "Choose a crop harvest"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_crop_drop', 'crop').crop('minecraft:carrot')
})
```

## What it does

The mature crop’s drops include a carrot and its own seeds.
