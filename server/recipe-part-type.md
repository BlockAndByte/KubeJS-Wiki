---
layout: wiki
title: "Read an ingredient component type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const ingredient = glass.getSchema().getKey('ingredient').component
  console.info('recipe-part-type ' + (ingredient.typeInfo().toString()))
})
```

## What it does

The smelting ingredient field reports the Minecraft `Ingredient` type.
