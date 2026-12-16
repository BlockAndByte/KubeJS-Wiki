---
layout: wiki
title: "Build a pattern key component"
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
	console.info('recipe-part-pattern ' + ingredient.asPatternKey().typeInfo().toString())
})
```

## What it does

The reported type maps characters to ingredients.
