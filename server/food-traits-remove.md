---
layout: wiki
title: "Count effects after removing Speed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-remove ' + (new Food().effect('minecraft:speed', 200, 1, 0.5).effect('minecraft:haste', 100, 0, 1).removeEffect('minecraft:speed').getEffects().size()))
})
```

## What it does

Adds Speed and Haste and removes Speed. One effect group remains. [Check the remaining duration](food-traits-remaining.md) to distinguish the two.
