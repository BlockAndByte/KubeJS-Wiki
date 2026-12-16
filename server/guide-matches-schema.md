---
layout: wiki
title: "Check that a recipe schema has keys"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Check that a recipe schema has keys (schema) = ' + (recipe.getSchema() != null))
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Check that a recipe schema has keys (keys) = ' + (recipe.getSchema().keys.size() > 0)
	)
})
```

## What it does

The vanilla glass recipe exposes a schema and the schema has at least one key.
