---
layout: wiki
title: "Count recipe constructors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-schema-constructors ' + (recipe.getSchema().constructors().size()))
})
```

## What it does

The smelting schema exposes three constructor entries.
