---
layout: wiki
title: "Read an existing recipe ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-ensure-id ' + (recipe.getOrCreateId()))
})
```

## What it does

Returns `minecraft:glass` for this existing recipe.
