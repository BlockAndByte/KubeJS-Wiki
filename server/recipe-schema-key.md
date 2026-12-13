---
layout: wiki
title: "Find an ingredient schema key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-schema-key ' + (recipe.getSchema().getKey('ingredient').name))
})
```

## What it does

The field lookup returns the key named `ingredient`.
