---
layout: wiki
title: "Read ingredient display stacks"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.loaded(event => {
  const stick = Ingredient.of('minecraft:stick')
  console.info('ingredient-stacks ' + (stick.getStackArray()[0].id + ' ' + stick.getDisplayStacks().size() + ' ' + stick.isWildcard() + ' ' + stick.asIngredient().test(Item.of('minecraft:stick'))))
})
```

## What it does

The stick ingredient had one display entry, was not a wildcard and matched a stick.
