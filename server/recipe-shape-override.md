---
layout: wiki
title: "Override a constructor value"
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
  const Constructor = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeConstructor')
  const ctor = new Constructor(result, ingredient)
  ctor.overrideValue(source.getKey('experience'), 0.25)
  console.info('recipe-shape-override ' + (ctor.overrides.size()))
})
```

## What it does

The constructor stores one override for experience. The example builds a local schema and leaves registered recipes unchanged.
