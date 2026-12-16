---
layout: wiki
title: "Compare recipe type functions"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-function ' + (recipe.getSerializationTypeFunction() === recipe.type))
})
```

## What it does

The serializer function and `recipe.type` refer to the same object for the vanilla glass recipe.
