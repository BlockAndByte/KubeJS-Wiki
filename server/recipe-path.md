---
layout: wiki
title: "Get the recipe path"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-path ' + recipe.getPath())
})
```

## What it does

Returns `glass`, the part after the namespace in `minecraft:glass`.
