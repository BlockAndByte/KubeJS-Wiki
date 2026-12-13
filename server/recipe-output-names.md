---
layout: wiki
title: "List recipe output fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-output-names ' + (recipe.outputValues().map(v => v.getKey().name).join(', ')))
})
```

## What it does

The two output fields are `result` and `experience`.
