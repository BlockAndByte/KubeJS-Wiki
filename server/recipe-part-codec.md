---
layout: wiki
title: "Reuse a component codec"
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
		'recipe-part-codec ' + ingredient.withCodec(ingredient.codec()).typeInfo().toString()
	)
})
```

## What it does

Reusing the ingredient codec preserved the `Ingredient` type.
