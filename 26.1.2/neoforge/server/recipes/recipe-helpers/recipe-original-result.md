---
title: Read the original result
topic_id: core.server.recipe-original-result
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-original-result.example
section: Server scripts
related:
  - core.server.recipe-original
  - core.server.recipe-original-json
  - core.server.recipe-get-group
  - core.server.recipe-type-key
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.originalRecipeResult.id` reads the item identifier for the original shaped recipe.

This handler takes the first match for `minecraft:diamond_hoe` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:diamond_hoe recipe.
	const recipe = event.findRecipes({ id: 'minecraft:diamond_hoe' }).iterator().next()
	console.info('recipe-original-result ' + recipe.originalRecipeResult.id)
})
```

## What it does

The vanilla shaped recipe returns `minecraft:diamond_hoe` as its original result.
