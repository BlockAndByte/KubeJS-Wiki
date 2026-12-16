---
layout: wiki
title: "Check the ingredient type for planks except oak"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the except result in ingredient.
	const ingredient = Ingredient.of('#minecraft:planks').except('minecraft:oak_planks')
	console.info('ingredient-format-except-custom ' + ingredient.isCustom())
})
```

## What it does

The ingredient for planks except oak reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
