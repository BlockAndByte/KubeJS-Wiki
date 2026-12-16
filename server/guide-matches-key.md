---
layout: wiki
title: "Read a recipe value with a schema key"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Read a recipe value with a schema key (key) = ' +
			recipe.getValue(recipe.getSchema().getKey('cookingtime'))
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Read a recipe value with a schema key (raw) = ' + recipe.get('cookingtime'))
})
```

## What it does

Resolve the key through the recipe schema before passing it to `getValue`. The shorter `get` accepts the field name directly. Both forms read `200 ticks` here.
