---
layout: wiki
title: "Read field roles"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-roles ' + (recipe.getSchema().keys.toArray().map(k => k.role.name()).join(', ')))
})
```

## What it does

The five fields, in schema order, have roles `OUTPUT`, `INPUT`, `OUTPUT`, `INPUT` and `OTHER`. The category is the last field.
