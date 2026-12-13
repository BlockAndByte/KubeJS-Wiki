---
layout: wiki
title: "Disable redstone conduction"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('block', event => {
  event.create('kubejs:block_conduction').redstoneConductor(false)
})
```

## What it does

The default state returns `false` for redstone conduction.
