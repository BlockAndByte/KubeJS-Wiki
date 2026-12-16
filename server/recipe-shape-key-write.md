---
layout: wiki
title: "Check whether a field is always written"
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
	console.info('recipe-shape-key-write ' + source.getKey('experience').alwaysWrite)
})
```

## What it does

The experience field’s `alwaysWrite` flag is false.
