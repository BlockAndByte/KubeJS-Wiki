---
title: Read original ingredients
topic_id: core.server.recipe-original-ingredients
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-original-ingredients.example
section: Server scripts
related:
  - core.server.recipe-original
  - core.server.recipe-original-json
  - core.server.recipe-original-result
  - core.server.recipe-original-glass
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.originalRecipeIngredients.size()`

Counts ingredient entries before changes.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original-ingredients ' + recipe.originalRecipeIngredients.size())
})
```

## What it does

The original glass recipe has one ingredient entry.
