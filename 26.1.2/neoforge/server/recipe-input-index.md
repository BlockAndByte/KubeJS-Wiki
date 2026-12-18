---
title: Read input field positions
topic_id: core.server.recipe-input-index
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-input-index.example
section: Server scripts
related:
  - core.server.recipe-ensure-id
  - core.server.recipe-roles
  - core.server.recipe-original-ingredients
  - core.server.recipe-original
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
				.map(v => v.index)
				.join(', ')
	)
})
```

## What it does

The ingredient and cooking time occupy zero-based schema positions 1 and 3.
