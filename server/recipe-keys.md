---
layout: wiki
title: "List recipe schema fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-keys ' +
			recipe
				.getSchema()
				.keys.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The smelting schema lists `result`, `ingredient`, `experience`, `cookingtime` and `category` in that order.
