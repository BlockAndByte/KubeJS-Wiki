---
title: Check the original smelting result
topic_id: core.server.recipe-original-glass
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-original-glass.example
section: Server scripts
related:
  - core.server.recipe-changed
  - core.server.recipe-original-ingredients
  - core.server.recipe-original
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`recipe.originalRecipeResult.empty` checks the original stack accessor. An empty stack here does not imply a missing smelting output.

This handler takes the first match for `minecraft:glass` during `ServerEvents.recipes`. Keep that recipe loaded.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original-glass ' + recipe.originalRecipeResult.empty)
})
```

## What it does

For the vanilla glass smelting recipe, `getOriginalRecipeResult()` returns an empty stack. The smelting recipe still produces glass. Use [output values](recipe-outputs.md) to inspect its result and experience.
