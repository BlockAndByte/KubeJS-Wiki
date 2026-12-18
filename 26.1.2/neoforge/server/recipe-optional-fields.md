---
title: Check which fields are optional
topic_id: core.server.recipe-optional-fields
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-optional-fields.example
section: Server scripts
related:
  - core.server.recipe-original-glass
  - core.server.recipe-changed
  - core.server.recipe-function
  - core.server.recipe-stream
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-optional-fields ' +
			recipe
				.schema
				.keys.toArray()
				.filter(k => k.optional())
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The optional fields are `experience`, `cookingtime` and `category`.
