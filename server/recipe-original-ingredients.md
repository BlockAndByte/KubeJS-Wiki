---
layout: wiki
title: "Read original ingredients"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original-ingredients ' + recipe.getOriginalRecipeIngredients().size())
})
```

## What it does

The original glass recipe has one ingredient entry.
