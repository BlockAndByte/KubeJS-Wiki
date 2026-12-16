---
layout: wiki
title: "Read a list element type"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the key result in ingredient.
	const ingredient = glass.getSchema().getKey('ingredient').component
	console.info('recipe-part-list-type ' + ingredient.asList().typeInfo().toString())
})
```

## What it does

The component reports a list of Minecraft ingredients.
