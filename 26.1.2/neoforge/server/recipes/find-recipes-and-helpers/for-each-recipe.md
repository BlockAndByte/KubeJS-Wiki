---
title: Run a callback for matching recipes
topic_id: core.server.for-each-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.for-each-recipe.example
section: Server scripts
related:
  - core.server.find-recipes
  - core.server.look-up-recipe-helper
  - core.server.use-namespaced-recipe-helper
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

`event.forEachRecipe(filter, callback)` passes a matching recipe object to the callback.

## Syntax

`event.forEachRecipe(filter, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass' }` | Selects the recipes this call applies to. |
| `callback` | `recipe => { … }` | Runs once for each matching recipe. |

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// For each recipe using the values below.
	// Filter, recipe callback.
	event.forEachRecipe({ id: 'minecraft:glass' }, recipe => {
		console.info(recipe.getId())
	})
})
```

## What it does

Writes the recipe ID to the server log once per matching recipe. It runs once per match, so an unmatched filter makes no callback calls.

[Compare modifiers by recipe type](../modifiers/recipe-modifier-guide.md)
