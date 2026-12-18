---
title: List cooking time functions
topic_id: core.server.recipe-functions
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-functions.example
section: Server scripts
related:
  - core.server.recipe-names
  - core.server.recipe-keys
  - core.server.recipe-shape-functions
  - core.server.recipe-shape-unique
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-functions ' +
			recipe.schema.getKey('cookingtime').validFunctionNames.toString()
	)
})
```

## What it does

The cooking time key exposes the function names `time` and `cookingTime`.
