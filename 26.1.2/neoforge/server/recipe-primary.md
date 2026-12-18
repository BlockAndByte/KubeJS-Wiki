---
title: Find the primary cooking time function
topic_id: core.server.recipe-primary
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-primary.example
section: Server scripts
related:
  - core.server.find-crafting-input-tag
  - core.server.search-crafting-input
  - core.server.guide-matches-record
  - core.server.recipe-path
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info(
		'recipe-primary ' + recipe.schema.getKey('cookingtime').primaryFunctionName
	)
})
```

## What it does

The primary function name for `cookingtime` is `time`.
