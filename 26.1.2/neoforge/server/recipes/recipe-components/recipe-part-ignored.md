---
title: Check the ignored flag
topic_id: core.server.recipe-part-ignored
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-ignored.example
section: Server scripts
related:
  - core.server.recipe-part-pattern
  - core.server.recipe-part-empty
  - core.server.recipe-part-union
  - core.server.compare-object-builders
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the key result in ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-ignored ' + ingredient.ignored)
})
```

## What it does

The ingredient component reports that it is not ignored.
