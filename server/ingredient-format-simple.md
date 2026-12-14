---
layout: wiki
title: "Check matching support for a stick"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ingredient = Ingredient.of('minecraft:stick')
  console.info('ingredient-format-simple ' + (ingredient.canBeUsedForMatching()))
})
```

## What it does

The ingredient for a stick returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
