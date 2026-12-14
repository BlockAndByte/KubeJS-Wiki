---
layout: wiki
title: "Get the recipe from its match context"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
ServerEvents.recipes(event => {
  var recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
  var Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.filter.RecipeMatchContext$Impl')
  var context = new Match(recipe)
  console.info('Get the recipe from its match context = ' + (context.recipe() == recipe))
})
```

## What it does

The match context points to the same glass recipe used to create it.
