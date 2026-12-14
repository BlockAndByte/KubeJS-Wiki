---
layout: wiki
title: "Count chorus fruit status effect groups"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-chorus ' + (new Food(Item.of('minecraft:chorus_fruit')).getEffects().size()))
})
```

## What it does

The builder reports zero status effect groups. This count does not describe other consumption actions such as teleportation.
