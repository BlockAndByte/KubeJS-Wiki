---
layout: wiki
title: "Disable block drops"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_drop').noDrops()
})
```

## What it does

The registered block has no loot table.
