---
layout: wiki
title: "Calculate the schema ID of a recipe"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const source = recipe.getSchema()
  console.info('recipe-shape-build-id ' + (source.buildUniqueId(recipe)))
})
```

## What it does

The smelting schema derives the path `glass` from this recipe.
