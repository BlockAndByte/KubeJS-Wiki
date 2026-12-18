---
title: Check the ingredient type for a stick or diamond
topic_id: core.server.ingredient-format-union-custom
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-union-custom.example
section: Server scripts
related:
  - core.server.ingredient-like
  - core.server.ingredient-format-simple-custom
  - core.server.ingredient-format-intersect-custom
  - core.server.ingredient-format-except-custom
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the or result in ingredient.
	const ingredient = Ingredient.of('minecraft:stick').or('minecraft:diamond')
	console.info('ingredient-format-union-custom ' + ingredient.custom)
})
```

## What it does

The ingredient for a stick or diamond reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
