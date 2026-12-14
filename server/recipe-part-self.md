---
layout: wiki
title: "Enable a single value on a list"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-self ' + (ingredient.asList().orSelf().canWriteSelf()))
})
```

## What it does

The list’s `orSelf` variant enables writing a single value.
