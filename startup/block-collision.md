---
layout: wiki
title: "Remove a block collision shape"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_collision').noCollision()
})
```

## What it does

The default state has an empty collision shape.
