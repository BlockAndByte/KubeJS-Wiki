---
layout: wiki
title: "Read the poisonous potato effect chance"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-potato ' + (new Food(Item.of('minecraft:poisonous_potato')).getEffects().get(0).probability()))
})
```

## What it does

The first effect group has a stored probability of approximately 60%. The server log shows the full floating-point value.
