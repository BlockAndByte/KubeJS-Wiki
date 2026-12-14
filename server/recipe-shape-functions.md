---
layout: wiki
title: "Check schema functions"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const source = recipe.getSchema()
  console.info('recipe-shape-functions ' + (source.functions.size()))
})
```

## What it does

The schema’s own function map was empty. The field-level functions are separate.
