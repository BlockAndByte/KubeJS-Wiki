---
layout: wiki
title: "Read field roles"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-roles ' +
			recipe
				.getSchema()
				.keys.toArray()
				.map(k => k.role.name())
				.join(', ')
	)
})
```

## What it does

The five fields, in schema order, have roles `OUTPUT`, `INPUT`, `OUTPUT`, `INPUT` and `OTHER`. The category is the last field.
