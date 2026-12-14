---
layout: wiki
title: "Check matching support for planks except oak"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const ingredient = Ingredient.of('#minecraft:planks').except('minecraft:oak_planks')
  console.info('ingredient-format-except ' + (ingredient.canBeUsedForMatching()))
})
```

## What it does

The ingredient for planks except oak returns `true` from `canBeUsedForMatching()`. This checks whether the ingredient supports matching. To check a particular stack, call `test(stack)`.
