---
layout: wiki
title: "Reuse a component codec"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-codec ' + (ingredient.withCodec(ingredient.codec()).typeInfo().toString()))
})
```

## What it does

Reusing the ingredient codec preserved the `Ingredient` type.
