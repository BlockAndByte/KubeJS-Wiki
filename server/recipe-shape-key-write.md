---
layout: wiki
title: "Check whether a field is always written"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const source = recipe.getSchema()
  console.info('recipe-shape-key-write ' + (source.getKey('experience').alwaysWrite))
})
```

## What it does

The experience field’s `alwaysWrite` flag is false.
