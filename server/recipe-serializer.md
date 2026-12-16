---
layout: wiki
title: "Look up the recipe serializer"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-serializer ' +
			(recipe.getSerializer() ===
				Registry.of('minecraft:recipe_serializer').get('minecraft:smelting'))
	)
})
```

## What it does

Compares the recipe’s serializer with the smelting entry in the registry. Both refer to the same object.
