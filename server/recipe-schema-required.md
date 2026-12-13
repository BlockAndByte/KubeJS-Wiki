---
layout: wiki
title: "Count required arguments"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-schema-required ' + (recipe.getSchema().minRequiredArguments()))
})
```

## What it does

The smelting schema reports a minimum of two arguments.
