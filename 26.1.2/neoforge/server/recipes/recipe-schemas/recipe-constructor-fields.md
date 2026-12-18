---
title: List the two-argument constructor fields
topic_id: core.server.recipe-constructor-fields
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-constructor-fields.example
section: Server scripts
related:
  - core.server.recipe-keys
  - core.server.recipe-optional-fields
  - core.server.recipe-shape-constructor
  - core.server.recipe-shape-override
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-constructor-fields ' +
			recipe
				.schema
				.constructors()
				.get(2)
				.keys.toArray()
				.map(k => k.name)
				.join(', ')
	)
})
```

## What it does

The two-argument constructor lists `result` first and `ingredient` second.
