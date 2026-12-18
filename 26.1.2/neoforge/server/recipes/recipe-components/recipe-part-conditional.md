---
title: Build a conditional list
topic_id: core.server.recipe-part-conditional
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-conditional.example
section: Server scripts
related:
  - core.server.recipe-part-int
  - core.server.recipe-part-long
  - core.server.recipe-part-list
  - core.server.recipe-part-map
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the key result in ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-conditional ' + ingredient.asConditionalList().conditional())
})
```

## What it does

The list reports that conditional entries are enabled.
