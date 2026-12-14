---
layout: wiki
title: "Add a local schema setter"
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
  schema.setOpFunction('demoCategory', source.getKey('category'), Java.loadClass('net.minecraft.world.item.crafting.CookingBookCategory').FOOD)
  console.info('recipe-shape-op ' + (schema.functions.containsKey('demoCategory')))
})
```

## What it does

The function map contains `demoCategory` after registration. This checks the function name only. The example builds a local schema and leaves registered recipes unchanged.
