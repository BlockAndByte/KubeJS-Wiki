---
layout: wiki
title: "Count included recipe keys"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const source = recipe.getSchema()
  console.info('recipe-shape-included ' + (source.includedKeys.size()))
})
```

## What it does

The schema reports four included fields.
