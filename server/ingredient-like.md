---
layout: wiki
title: "Check possible ingredient values"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ingredient = Ingredient.of('minecraft:diamond')
  console.info('ingredient-like ' + ([ingredient, 'minecraft:diamond', 3, null].map(v => Ingredient.isIngredientLike(v)).join(', ')))
})
```

## What it does

Returns `true` for the constructed ingredient and `false` for a string ID, a number and `null`.
