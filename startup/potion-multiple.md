---
layout: wiki
title: "Combine two potion effects"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('potion', event => {
  event.create('kubejs:potion_multiple').effect('minecraft:speed', 300, 1).effect('minecraft:haste', 200, 0)
})
```

## What it does

The potion holds Speed II for 300 ticks and Haste I for 200 ticks.
