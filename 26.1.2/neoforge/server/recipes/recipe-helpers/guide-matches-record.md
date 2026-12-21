---
title: Get the recipe from its match context
topic_id: core.server.guide-matches-record
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-record.example
section: Server scripts
related:
  - core.server.recipe-path
  - core.server.recipe-inputs
  - core.server.guide-matches-outputs
  - core.server.guide-matches-inputs
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`context.recipe()` returns the recipe supplied to the match context.

## Example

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
