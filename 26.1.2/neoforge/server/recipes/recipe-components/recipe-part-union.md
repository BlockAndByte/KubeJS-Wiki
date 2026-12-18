---
title: Combine two component types
topic_id: core.server.recipe-part-union
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-union.example
section: Server scripts
related:
  - core.server.recipe-part-empty
  - core.server.recipe-part-ignored
  - core.server.compare-object-builders
  - core.server.recipe-part-conditional-flag
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the key result in ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info(
		'recipe-part-union ' +
			ingredient.or(glass.schema.getKey('result').component).typeInfo().toString()
	)
})
```

## What it does

The reported type accepts an ingredient or an item stack.
