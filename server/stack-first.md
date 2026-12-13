---
layout: wiki
title: "Read an ingredient and tag key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const sticks = Ingredient.of('minecraft:stick')
  console.info('first ' + Ingredient.isIngredient(sticks) + ' ' + Ingredient.first(sticks).id + ' ' + Ingredient.tagKeyOf(Ingredient.of('#minecraft:planks')))
})
```

## What it does

The first match was a stick. The planks lookup returned the `minecraft:planks` item tag key.
