---
layout: wiki
title: "Check the ingredient type for oak in the planks tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ingredient = Ingredient.of('#minecraft:planks').and('minecraft:oak_planks')
  console.info('ingredient-format-intersect-custom ' + (ingredient.isCustom()))
})
```

## What it does

The ingredient for oak in the planks tag reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
