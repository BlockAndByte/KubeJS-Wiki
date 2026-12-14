---
layout: wiki
title: "Enable a list condition"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-conditional-flag ' + (ingredient.asList().asConditional().conditional()))
})
```

## What it does

Converting a list with `asConditional()` enables its conditional flag.
