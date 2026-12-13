---
layout: wiki
title: "Check whether a recipe changed"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-changed ' + (recipe.hasChanged()))
})
```

## What it does

The vanilla glass recipe reports `false` before this handler makes any changes. The script only reads the flag.
