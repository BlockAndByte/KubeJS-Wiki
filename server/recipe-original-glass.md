---
layout: wiki
title: "Check the original smelting result"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original-glass ' + recipe.getOriginalRecipeResult().isEmpty())
})
```

## What it does

For the vanilla glass smelting recipe, `getOriginalRecipeResult()` returns an empty stack. The smelting recipe still produces glass. Use [output values](recipe-outputs.md) to inspect its result and experience.
