---
layout: wiki
title: "Check the ingredient type for a stick"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ingredient = Ingredient.of('minecraft:stick')
  console.info('ingredient-format-simple-custom ' + (ingredient.isCustom()))
})
```

## What it does

The ingredient for a stick reports `false` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
