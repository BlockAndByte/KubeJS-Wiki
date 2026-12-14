---
layout: wiki
title: "Read a food effect\u2019s probability"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-probability ' + (new Food().effect('minecraft:speed', 200, 1, 0.5).getEffects().get(0).probability()))
})
```

## What it does

Reads back the configured probability of `0.5` (50%). This checks the stored chance without rolling it.
