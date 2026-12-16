---
layout: wiki
title: "Check whether a field is excluded"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.getSchema()
	console.info('recipe-shape-key-excluded ' + source.getKey('category').excluded)
})
```

## What it does

The category key reports that it is excluded.
