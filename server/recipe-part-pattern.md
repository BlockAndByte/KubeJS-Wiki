---
layout: wiki
title: "Build a pattern key component"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-pattern ' + (ingredient.asPatternKey().typeInfo().toString()))
})
```

## What it does

The reported type maps characters to ingredients.
