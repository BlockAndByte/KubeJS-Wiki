---
title: Read a recipe match context’s registry operations
topic_id: core.server.guide-matches-ops
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-ops.example
section: Server scripts
related:
  - core.server.recipe-serializer
  - core.server.guide-matches-key
  - core.server.guide-matches-time
  - core.server.guide-matches-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`context.ops()` accesses the registry operations attached to the match context.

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
	console.info('Read a recipe match contexts registry operations = ' + (context.ops() != null))
})
```

## What it does

The glass recipe’s match context supplies registry operations for data conversion.
