---
layout: wiki
title: "Override a local schema type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
ServerEvents.recipes(event => {
  const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  const source = recipe.getSchema()
  const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
  const result = source.getKey('result')
  const ingredient = source.getKey('ingredient')
  const schema = new Schema(result, ingredient)
  schema.typeOverride('minecraft:smelting')
  console.info('recipe-shape-type ' + (schema.typeOverride))
})
```

## What it does

The local type override stores `minecraft:smelting`. The example builds a local schema and leaves registered recipes unchanged.
