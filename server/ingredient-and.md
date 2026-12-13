---
layout: wiki
title: "Intersect two ingredients"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const both = Ingredient.of('#minecraft:planks').and('minecraft:oak_planks')
  console.info('ingredient-and ' + (Ingredient.of('#minecraft:planks').test(Item.of('minecraft:spruce_planks')) + ' ' + both.test(Item.of('minecraft:oak_planks')) + ' ' + both.test(Item.of('minecraft:spruce_planks'))))
})
```

## What it does

The planks tag includes spruce. Combining it with oak using `and` accepts oak and rejects spruce.
