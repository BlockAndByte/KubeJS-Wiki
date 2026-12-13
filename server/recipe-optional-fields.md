---
layout: wiki
title: "Check which fields are optional"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-optional-fields ' + (recipe.getSchema().keys.toArray().filter(k => k.optional()).map(k => k.name).join(', ')))
})
```

## What it does

The optional fields are `experience`, `cookingtime` and `category`.
