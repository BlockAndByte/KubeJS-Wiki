---
layout: wiki
title: "Filter a recipe by input and output"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Filter a recipe by input and output (input sand) = ' +
			event.findRecipes({ id: 'minecraft:glass', input: 'minecraft:sand' }).size()
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Filter a recipe by input and output (output sand) = ' +
			event.findRecipes({ id: 'minecraft:glass', output: 'minecraft:sand' }).size()
	)
})
```

## What it does

Sand matched the glass recipe as an input. Filtering the same recipe for sand as the output returned zero matches.
