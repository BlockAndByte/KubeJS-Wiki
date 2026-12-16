---
layout: wiki
title: "Read the recipe group"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-get-group ' + (recipe.getGroup() === ''))
})
```

## What it does

The glass recipe’s group is the empty string. The comparison prints `true`.
