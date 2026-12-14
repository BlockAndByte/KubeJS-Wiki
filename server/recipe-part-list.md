---
layout: wiki
title: "Build a list component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-list ' + (ingredient.asList().canWriteSelf()))
})
```

## What it does

The plain list component reports `false` for writing a single value directly.
