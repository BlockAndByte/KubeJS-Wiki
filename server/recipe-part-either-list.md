---
layout: wiki
title: "Allow conditional lists and single values"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-either-list ' + (ingredient.asConditionalListOrSelf().canWriteSelf() + ' / ' + ingredient.asConditionalListOrSelf().conditional()))
})
```

## What it does

Both the single-value flag and the conditional flag are enabled.
