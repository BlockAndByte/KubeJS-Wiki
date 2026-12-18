---
title: Check whether a recipe changed
topic_id: core.server.recipe-changed
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-changed.example
section: Server scripts
related:
  - core.server.guide-matches-schema
  - core.server.recipe-original-glass
  - core.server.recipe-optional-fields
  - core.server.recipe-function
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const recipe = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	console.info('recipe-changed ' + recipe.hasChanged())
})
```

## What it does

The vanilla glass recipe reports `false` before this handler makes any changes. The script only reads the flag.
