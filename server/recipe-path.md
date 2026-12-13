---
layout: wiki
title: "Get the recipe path"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-path ' + (recipe.getPath()))
})
```

## What it does

Returns `glass`, the part after the namespace in `minecraft:glass`.
