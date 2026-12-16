---
layout: wiki
title: "Check schema functions"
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
	console.info('recipe-shape-functions ' + source.functions.size())
})
```

## What it does

The schema’s own function map was empty. The field-level functions are separate.
