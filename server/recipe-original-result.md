---
layout: wiki
title: "Read the original result"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:diamond_hoe recipe.
	const recipe = event.findRecipes({ id: 'minecraft:diamond_hoe' }).iterator().next()
	console.info('recipe-original-result ' + recipe.getOriginalRecipeResult().id)
})
```

## What it does

The vanilla shaped recipe returns `minecraft:diamond_hoe` as its original result.
