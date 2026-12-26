---
title: Read the original cooking time
topic_id: core.server.recipe-original
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-original.example
section: Server scripts
related:
  - core.server.recipe-original-ingredients
  - core.server.recipe-original-json
  - core.server.recipe-original-result
  - core.server.recipe-original-glass
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`recipe.originalRecipe.cookingTime()`

Reads the vanilla cooking duration in ticks.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original ' + recipe.originalRecipe.cookingTime())
})
```

## What it does

The original vanilla smelting recipe reports 200 ticks of cooking time.
