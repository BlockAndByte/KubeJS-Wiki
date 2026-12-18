---
title: Calculate the schema ID of a recipe
topic_id: core.server.recipe-shape-build-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-build-id.example
section: Server scripts
related:
  - core.server.recipe-shape-constructor
  - core.server.recipe-shape-two
  - core.server.recipe-schema-optional
  - core.server.recipe-schema-generated
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.schema
	console.info('recipe-shape-build-id ' + source.buildUniqueId(recipe))
})
```

## What it does

The smelting schema derives the path `glass` from this recipe.
