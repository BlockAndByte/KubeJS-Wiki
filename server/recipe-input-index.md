---
layout: wiki
title: "Read input field positions"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-input-index ' +
			recipe
				.inputValues()
				.map(v => v.getIndex())
				.join(', ')
	)
})
```

## What it does

The ingredient and cooking time occupy zero-based schema positions 1 and 3.
