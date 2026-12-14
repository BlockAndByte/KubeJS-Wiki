---
layout: wiki
title: "Check the ignored flag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-ignored ' + (ingredient.isIgnored()))
})
```

## What it does

The ingredient component reports that it is not ignored.
