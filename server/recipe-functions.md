---
layout: wiki
title: "List cooking time functions"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-functions ' +
			recipe.getSchema().getKey('cookingtime').getValidFunctionNames().toString()
	)
})
```

## What it does

The cooking time key exposes the function names `time` and `cookingTime`.
