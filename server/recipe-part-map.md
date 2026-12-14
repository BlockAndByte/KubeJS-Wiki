---
layout: wiki
title: "Build a map component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-map ' + (ingredient.asMap(ingredient).typeInfo().toString()))
})
```

## What it does

Both map keys and values have the ingredient type.
