---
layout: wiki
title: "Check generated constructors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-schema-generated ' + (recipe.getSchema().constructorsGenerated()))
})
```

## What it does

The smelting schema reports that its constructors were generated.
