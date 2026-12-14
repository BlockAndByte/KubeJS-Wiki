---
layout: wiki
title: "Check whether a field is excluded"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const source = recipe.getSchema()
  console.info('recipe-shape-key-excluded ' + (source.getKey('category').excluded))
})
```

## What it does

The category key reports that it is excluded.
