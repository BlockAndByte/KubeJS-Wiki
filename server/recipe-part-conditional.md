---
layout: wiki
title: "Build a conditional list"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-conditional ' + (ingredient.asConditionalList().conditional()))
})
```

## What it does

The list reports that conditional entries are enabled.
