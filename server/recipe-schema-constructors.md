---
layout: wiki
title: "Count recipe constructors"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-schema-constructors ' + recipe.getSchema().constructors().size())
})
```

## What it does

The smelting schema exposes three constructor entries.
