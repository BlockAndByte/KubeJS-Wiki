---
layout: wiki
title: "Read the container for mushroom stew"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const Food = Java.loadClass('dev.latvian.mods.kubejs.item.FoodBuilder')
  console.info('food-traits-stew ' + (new Food(Item.of('minecraft:mushroom_stew')).getUsingConvertsTo().getId()))
})
```

## What it does

Reads the conversion item configured for mushroom stew. The server logs `minecraft:bowl`.
