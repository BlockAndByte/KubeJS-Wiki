---
layout: wiki
title: "Remove a food effect"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_remove_effect').food(food => food.nutrition(3).saturation(0.5).effect('minecraft:speed', 200, 0, 1.0).removeEffect('minecraft:speed'))
})
```

## What it does

Adds Speed and removes it again. The final list of consumption effects is empty.
