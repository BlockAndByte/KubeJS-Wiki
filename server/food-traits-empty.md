---
layout: wiki
title: "Check whether an apple has a container"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-empty ' + (new Food(Item.of('minecraft:apple')).getUsingConvertsTo().isEmpty()))
})
```

## What it does

The conversion stack for an apple is empty, so `isEmpty()` returns `true`.
