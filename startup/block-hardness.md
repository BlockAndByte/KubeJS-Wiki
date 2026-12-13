---
layout: wiki
title: "Set block hardness"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_hardness').hardness(4.5)
})
```

## What it does

Sets the default state’s destroy speed (hardness) to 4.5.
