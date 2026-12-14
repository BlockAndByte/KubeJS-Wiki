---
layout: wiki
title: "Combine two component types"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-union ' + (ingredient.or(glass.getSchema().getKey('result').component).typeInfo().toString()))
})
```

## What it does

The reported type accepts an ingredient or an item stack.
