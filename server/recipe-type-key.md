---
layout: wiki
title: "Read the recipe serializer key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-type-key ' + recipe.getTypeKey())
})
```

## What it does

Logs the resource key for `minecraft:smelting` in the recipe serializer registry.
