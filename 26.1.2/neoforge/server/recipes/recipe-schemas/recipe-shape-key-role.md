---
title: Read a recipe key role
topic_id: core.server.recipe-shape-key-role
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-shape-key-role.example
section: Server scripts
related:
  - core.server.recipe-shape-override
  - core.server.recipe-shape-type
  - core.server.register-a-recipe-schema
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the schema result in source.
	const source = recipe.schema
	console.info('recipe-shape-key-role ' + source.getKey('category').role.name())
})
```

## What it does

The category key has the role `OTHER`.
