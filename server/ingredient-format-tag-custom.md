---
layout: wiki
title: "Check the ingredient type for the planks tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in ingredient.
	const ingredient = Ingredient.of('#minecraft:planks')
	console.info('ingredient-format-tag-custom ' + ingredient.isCustom())
})
```

## What it does

The ingredient for the planks tag reports `false` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
