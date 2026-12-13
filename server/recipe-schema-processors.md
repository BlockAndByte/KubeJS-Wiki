---
layout: wiki
title: "Count recipe post-processors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-schema-processors ' + (recipe.getSchema().postProcessors().size()))
})
```

## What it does

The smelting schema reports zero post-processors.
