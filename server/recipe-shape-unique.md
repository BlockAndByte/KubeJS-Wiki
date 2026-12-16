---
layout: wiki
title: "List fields used for unique recipe IDs"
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
	console.info(
		'recipe-shape-unique ' +
			source
				.uniqueIds()
				.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The smelting schema uses the result field for its unique IDs.
