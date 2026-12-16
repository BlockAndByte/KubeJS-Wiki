---
layout: wiki
title: "Inspect input component values"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-inputs ' +
			recipe
				.inputValues()
				.map(v => v.getKey().name)
				.join(', ')
	)
})
```

## What it does

The glass recipe has two input fields, `ingredient` and `cookingtime`. Cooking time counts as a field here even though it is not an item.
