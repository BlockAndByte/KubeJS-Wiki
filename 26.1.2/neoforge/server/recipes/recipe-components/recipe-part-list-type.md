---
title: Read a list element type
topic_id: core.server.recipe-part-list-type
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-part-list-type.example
section: Server scripts
related:
  - core.server.recipe-part-self
  - core.server.recipe-part-allow-empty
  - core.server.recipe-part-type
  - core.server.recipe-part-codec
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Find the minecraft:glass recipe.
	const glass = event.findRecipes({ id: 'minecraft:glass' }).iterator().next()
	// Store the key result in ingredient.
	const ingredient = glass.schema.getKey('ingredient').component
	console.info('recipe-part-list-type ' + ingredient.asList().typeInfo().toString())
})
```

## What it does

The component reports a list of Minecraft ingredients.
