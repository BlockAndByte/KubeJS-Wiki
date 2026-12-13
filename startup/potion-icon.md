---
layout: wiki
title: "Set the potion icon flag"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('potion', event => {
  event.create('kubejs:potion_icon').effect('minecraft:speed', 300, 1, true, false, true)
})
```

## What it does

The ambient Speed entry has particles disabled and the icon enabled.
