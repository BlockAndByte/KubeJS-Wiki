---
layout: wiki
title: "Allow a list or one value"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-single ' + (ingredient.asListOrSelf().canWriteSelf()))
})
```

## What it does

The list-or-single component reports `true` for writing a single value directly.
