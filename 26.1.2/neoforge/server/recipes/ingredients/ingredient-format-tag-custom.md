---
title: Check the ingredient type for the planks tag
topic_id: core.server.ingredient-format-tag-custom
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-format-tag-custom.example
section: Server scripts
related:
  - core.server.ingredient-format-intersect-custom
  - core.server.ingredient-format-except-custom
  - core.server.ingredient-strict
  - core.server.ingredient-except
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in ingredient.
	const ingredient = Ingredient.of('#minecraft:planks')
	console.info('ingredient-format-tag-custom ' + ingredient.custom)
})
```

## What it does

The ingredient for the planks tag reports `false` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
