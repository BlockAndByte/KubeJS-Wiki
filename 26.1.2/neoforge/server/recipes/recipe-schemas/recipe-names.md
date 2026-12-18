---
title: List aliases for cooking time
topic_id: core.server.recipe-names
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-names.example
section: Server scripts
related:
  - core.server.recipe-functions
  - core.server.recipe-primary
  - core.server.recipe-schema-key
  - core.server.recipe-shape-unique
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-names ' + recipe.schema.getKey('cookingtime').names.toString())
})
```

## What it does

The schema lists `cookingtime` as the field name. Function names are listed separately.
