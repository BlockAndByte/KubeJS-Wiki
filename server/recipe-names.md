---
layout: wiki
title: "List aliases for cooking time"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-names ' + recipe.getSchema().getKey('cookingtime').names.toString())
})
```

## What it does

The schema lists `cookingtime` as the field name. Function names are listed separately.
