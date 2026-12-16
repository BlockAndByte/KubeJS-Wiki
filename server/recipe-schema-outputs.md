---
layout: wiki
title: "Count output fields"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-outputs ' + recipe.getSchema().outputCount())
})
```

## What it does

The smelting schema counts two outputs, the result and the experience value.
