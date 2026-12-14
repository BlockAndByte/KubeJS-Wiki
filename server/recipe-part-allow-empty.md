---
layout: wiki
title: "Inspect the empty-list rule"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-allow-empty ' + (ingredient.asList().allowEmpty()))
})
```

## What it does

The list component reports that empty lists are disallowed.
