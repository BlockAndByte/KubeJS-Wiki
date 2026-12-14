---
layout: wiki
title: "Check the ingredient type for a stick or diamond"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ingredient = Ingredient.of('minecraft:stick').or('minecraft:diamond')
  console.info('ingredient-format-union-custom ' + (ingredient.isCustom()))
})
```

## What it does

The ingredient for a stick or diamond reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
