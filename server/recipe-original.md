---
layout: wiki
title: "Read the original cooking time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original ' + recipe.getOriginalRecipe().cookingTime())
})
```

## What it does

The original vanilla smelting recipe reports 200 ticks of cooking time.
