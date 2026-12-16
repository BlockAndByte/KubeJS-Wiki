---
layout: wiki
title: "Read an existing recipe ID"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-ensure-id ' + recipe.getOrCreateId())
})
```

## What it does

Returns `minecraft:glass` for this existing recipe.
