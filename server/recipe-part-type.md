---
layout: wiki
title: "Read an ingredient component type"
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
	console.info('recipe-part-type ' + ingredient.typeInfo().toString())
})
```

## What it does

The smelting ingredient field reports the Minecraft `Ingredient` type.
