---
layout: wiki
title: "Combine two component types"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the key result in ingredient.
	const ingredient = glass.getSchema().getKey('ingredient').component
	console.info(
		'recipe-part-union ' +
			ingredient.or(glass.getSchema().getKey('result').component).typeInfo().toString()
	)
})
```

## What it does

The reported type accepts an ingredient or an item stack.
