---
title: Filter a recipe by input and output
topic_id: core.server.guide-matches-input-sand
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-input-sand.example
section: Server scripts
related:
  - core.server.exclude-recipe-matches
  - core.server.filter-recipe-ids-by-pattern
  - core.server.filter-recipes-by-input
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Read the result in the server log. The example assumes the vanilla recipe is present.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Runs when `ServerEvents.recipes` fires. |

`event.findRecipes(filter).iterator().next()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass' }` | Limits which entries the call affects. |

`event.findRecipes(filter).size()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `filter` | `{ id: 'minecraft:glass', input: 'minecraft:sand' }` | Limits which entries the call affects. |

Runs while recipes are being built.

`event.findRecipes({ id: 'minecraft:glass' })` Find the minecraft:glass recipe.

## Example

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Filter a recipe by input and output (input sand) = ' +
			// Count glass recipes that accept sand.
			event.findRecipes({ id: 'minecraft:glass', input: 'minecraft:sand' }).size()
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Filter a recipe by input and output (output sand) = ' +
			// Count glass recipes that produce sand.
			event.findRecipes({ id: 'minecraft:glass', output: 'minecraft:sand' }).size()
	)
})
```

## What it does

Sand matched the glass recipe as an input. Filtering the same recipe for sand as the output returned zero matches.
