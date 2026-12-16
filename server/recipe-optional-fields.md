---
layout: wiki
title: "Check which fields are optional"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-optional-fields ' +
			recipe
				.getSchema()
				.keys.toArray()
				.filter(k => k.optional())
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The optional fields are `experience`, `cookingtime` and `category`.
