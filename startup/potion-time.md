---
layout: wiki
title: "Set a potion duration"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('potion', event => {
  event.create('kubejs:potion_time').effect('minecraft:speed', 300)
})
```

## What it does

The Speed entry lasts 300 ticks and uses amplifier 0.
