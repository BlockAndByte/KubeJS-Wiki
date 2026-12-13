---
layout: wiki
title: "Add a food effect"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_effect').food(food => food.nutrition(3).saturation(0.5).effect('minecraft:speed', 200, 0, 1.0))
})
```

## What it does

The consumable contains a Speed effect for 200 ticks with probability 1.
