---
layout: wiki
title: "Read the eating time for dried kelp"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-kelp ' + (new Food(Item.of('minecraft:dried_kelp')).getEatSeconds()))
})
```

## What it does

The configured eating time is about 0.8 seconds. Compare the [apple’s time](food-read-apple.md).
