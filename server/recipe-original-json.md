---
layout: wiki
title: "Read the original recipe JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-original-json ' + recipe.originalJson.get('type').getAsString())
})
```

## What it does

The original JSON stores `minecraft:smelting` in its `type` field.
