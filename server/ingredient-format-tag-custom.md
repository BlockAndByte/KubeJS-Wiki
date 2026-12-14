---
layout: wiki
title: "Check the ingredient type for the planks tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ingredient = Ingredient.of('#minecraft:planks')
  console.info('ingredient-format-tag-custom ' + (ingredient.isCustom()))
})
```

## What it does

The ingredient for the planks tag reports `false` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
