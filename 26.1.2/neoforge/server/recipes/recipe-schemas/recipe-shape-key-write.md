---
title: Check whether a field is always written
topic_id: core.server.recipe-shape-key-write
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-key-write.example
section: Server scripts
related:
  - core.server.recipe-shape-functions
  - core.server.recipe-schema-visibility
  - core.server.recipe-shape-key-excluded
  - core.server.recipe-shape-unique-id
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.schema
	console.info('recipe-shape-key-write ' + source.getKey('experience').alwaysWrite)
})
```

## What it does

The experience field’s `alwaysWrite` flag is false.
