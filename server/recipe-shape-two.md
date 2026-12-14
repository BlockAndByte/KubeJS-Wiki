---
layout: wiki
title: "Build a two-field schema"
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
  console.info('recipe-shape-two ' + (schema.inputCount() + ' / ' + schema.outputCount()))
})
```

## What it does

The new schema reports one input field and one output field. The example builds a local schema and leaves registered recipes unchanged.
