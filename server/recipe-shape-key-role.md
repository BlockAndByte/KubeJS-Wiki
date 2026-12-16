---
layout: wiki
title: "Read a recipe key role"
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
	console.info('recipe-shape-key-role ' + source.getKey('category').role.name())
})
```

## What it does

The category key has the role `OTHER`.
