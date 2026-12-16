---
layout: wiki
title: "Enable a single value on a list"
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
	console.info('recipe-part-self ' + ingredient.asList().orSelf().canWriteSelf())
})
```

## What it does

The list’s `orSelf` variant enables writing a single value.
