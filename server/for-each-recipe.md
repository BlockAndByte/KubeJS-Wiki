---
layout: wiki
title: "Run a callback for matching recipes"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

`event.forEachRecipe(filter, callback)` passes a matching recipe object to the callback.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// For each recipe using the values below.
	event.forEachRecipe({ id: 'minecraft:glass' }, recipe => {
		console.info(recipe.getId())
	})
})
```

## What it does

Writes the recipe ID to the server log once per matching recipe. It runs once per match, so an unmatched filter makes no callback calls.

[Compare modifiers by recipe type](recipe-modifier-guide.md)
