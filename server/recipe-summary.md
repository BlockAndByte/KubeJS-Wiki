---
layout: wiki
title: "Describe a recipe conversion"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  console.info('recipe-summary ' + (recipe.getFromToString().split(' -> ')[1]))
})
```

## What it does

Reads the output side of the conversion summary. The glass recipe reports `[1 minecraft:glass,0.1]`.
