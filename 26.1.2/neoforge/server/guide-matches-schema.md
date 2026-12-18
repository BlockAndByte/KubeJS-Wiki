---
title: Check that a recipe schema has keys
topic_id: core.server.guide-matches-schema
kind: guide
folders:
  - server_scripts
examples:
  - core.server.guide-matches-schema.example
section: Server scripts
related:
  - core.server.guide-matches-group
  - core.server.inspect-special-flags
  - core.server.recipe-original-glass
  - core.server.recipe-changed
---

**Folder** [`kubejs/server_scripts/`](index.md)

Start the server or reopen the world and read the server log. The example assumes the vanilla recipe is present.

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('Check that a recipe schema has keys (schema) = ' + (recipe.schema != null))
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'Check that a recipe schema has keys (keys) = ' + (recipe.schema.keys.size() > 0)
	)
})
```

## What it does

The vanilla glass recipe exposes a schema and the schema has at least one key.
