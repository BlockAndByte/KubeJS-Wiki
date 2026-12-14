---
layout: wiki
title: "Check an empty ingredient list"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-empty ' + (ingredient.asList().isEmpty([])))
})
```

## What it does

The empty array passes the component’s emptiness check.
