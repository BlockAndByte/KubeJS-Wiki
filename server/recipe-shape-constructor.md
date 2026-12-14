---
layout: wiki
title: "Add a recipe constructor"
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
  schema.addConstructor(result, ingredient)
  console.info('recipe-shape-constructor ' + (schema.constructors().get(2).keys.size()))
})
```

## What it does

The two-argument constructor lists two fields. `addConstructor` is the JavaScript name. The example builds a local schema and leaves registered recipes unchanged.
