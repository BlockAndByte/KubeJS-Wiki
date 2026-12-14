---
layout: wiki
title: "Choose several ID fields"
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
  schema.uniqueIds([result, ingredient])
  console.info('recipe-shape-unique-ids ' + (schema.uniqueIds().size()))
})
```

## What it does

The local schema now uses two fields to build its ID. The example builds a local schema and leaves registered recipes unchanged.
