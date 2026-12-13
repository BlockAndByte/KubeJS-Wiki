---
layout: wiki
title: "Set a map color"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_map').mapColor('grass')
})
```

## What it does

The default state reports the grass map color, `8368696`.
