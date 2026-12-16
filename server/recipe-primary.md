---
layout: wiki
title: "Find the primary cooking time function"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-primary ' + recipe.getSchema().getKey('cookingtime').getPrimaryFunctionName()
	)
})
```

## What it does

The primary function name for `cookingtime` is `time`.
