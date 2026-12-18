---
title: List fields used for unique recipe IDs
topic_id: core.server.recipe-shape-unique
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-unique.example
section: Server scripts
related:
  - core.server.recipe-schema-required
  - core.server.recipe-schema-key
  - core.server.recipe-shape-override
  - core.server.recipe-shape-type
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.schema
	console.info(
		'recipe-shape-unique ' +
			source
				.uniqueIds()
				.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The smelting schema uses the result field for its unique IDs.
