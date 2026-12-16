---
layout: wiki
title: "Get the recipe from its match context"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Load the RecipeMatchContext$Impl Java class.
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.filter.RecipeMatchContext$Impl')
	// Create the context object used below.
	const context = new Match(recipe)
	console.info('Get the recipe from its match context = ' + (context.recipe() == recipe))
})
```

## What it does

The match context points to the same glass recipe used to create it.
