---
title: Build a pattern key component
topic_id: core.server.recipe-part-pattern
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-pattern.example
section: Server scripts
related:
  - core.server.recipe-part-list
  - core.server.recipe-part-map
  - core.server.recipe-part-empty
  - core.server.recipe-part-ignored
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ingredient.asPatternKey().typeInfo().toString()`

`ingredient.asPatternKey()` describes the mapping from pattern symbols to ingredients.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Read the component for the smelting ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-pattern ' + ingredient.asPatternKey().typeInfo().toString())
})
```

## What it does

The reported type maps characters to ingredients.
