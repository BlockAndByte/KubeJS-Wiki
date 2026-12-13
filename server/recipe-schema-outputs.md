---
layout: wiki
title: "Count output fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-schema-outputs ' + (recipe.getSchema().outputCount()))
})
```

## What it does

The smelting schema counts two outputs, the result and the experience value.
