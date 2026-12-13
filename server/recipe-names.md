---
layout: wiki
title: "List aliases for cooking time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-names ' + (recipe.getSchema().getKey('cookingtime').names.toString()))
})
```

## What it does

The schema lists `cookingtime` as the field name. Function names are listed separately.
