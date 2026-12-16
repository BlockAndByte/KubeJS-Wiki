---
layout: wiki
title: "Read a recipe’s cooking time in ticks"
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
		'Read a recipes cooking time in ticks (time) = ' + recipe.get('cookingtime').intTicks()
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Read a recipes cooking time in ticks (long) = ' + recipe.get('cookingtime').ticks()
	)
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Read a recipes cooking time in ticks (units) = ' +
			(recipe.get('cookingtime').getUnits().size() > 0)
	)
})
```

## What it does

Both tick getters return 200. The duration also exposes a nonempty list of units.

The vanilla recipes for smelting raw iron and raw copper also take 200 ticks each. [Check the recipe type](guide-matches-type.md) before looking for a cooking time.
