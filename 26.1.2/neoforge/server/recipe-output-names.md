---
title: List recipe output fields
topic_id: core.server.recipe-output-names
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-output-names.example
section: Server scripts
related:
  - core.server.recipe-names
  - core.server.recipe-functions
  - core.server.recipe-keys
  - core.server.recipe-constructor-fields
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-output-names ' +
			recipe
				.outputValues()
				.map(v => v.key.name)
				.join(', ')
	)
})
```

## What it does

The two output fields are `result` and `experience`.
