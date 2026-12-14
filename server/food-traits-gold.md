---
layout: wiki
title: "Count golden apple effect groups"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-gold ' + (new Food(Item.of('minecraft:golden_apple')).getEffects().size()))
})
```

## What it does

The golden apple builder contains one group of status effects. That group holds [two effects](food-traits-count.md).
