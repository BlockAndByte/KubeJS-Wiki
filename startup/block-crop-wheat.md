---
layout: wiki
title: "Use wheat crop outlines"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_crop_wheat', 'crop').age(7, shapes => shapes.wheat())
})
```

## What it does

The wheat outline starts at 2 of 16 units high and reaches 16 of 16 at the final age.
