---
layout: wiki
title: "Choose an ID field"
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
  schema.uniqueId(result)
  console.info('recipe-shape-unique-id ' + (schema.uniqueIds().get(0).name))
})
```

## What it does

The result field is now the first ID field. The example builds a local schema and leaves registered recipes unchanged.
