---
layout: wiki
title: "Check schema visibility"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-schema-visibility ' + (recipe.getSchema().isHidden()))
})
```

## What it does

The smelting schema reports `false` for `isHidden()`.
