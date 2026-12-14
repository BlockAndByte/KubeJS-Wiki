---
layout: wiki
title: "Read a recipe match context’s registry operations"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
ServerEvents.recipes(event => {
  var recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  var Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.filter.RecipeMatchContext$Impl')
  var context = new Match(recipe)
  console.info('Read a recipe match contexts registry operations = ' + (context.ops() != null))
})
```

## What it does

The glass recipe’s match context supplies registry operations for data conversion.
