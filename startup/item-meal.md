---
layout: wiki
title: "Build food properties"
section: Startup scripts
---

**Folder** [`kubejs/startup_scripts/`](index.md)

Restart Minecraft after saving the script.

```javascript
StartupEvents.registry('item', event => {
  event.create('kubejs:item_meal').food(food => food.nutrition(4).saturation(0.5).alwaysEdible())
})
```

## What it does

Sets nutrition to 4 and saturation to 4 points. The food component allows eating at full hunger.
