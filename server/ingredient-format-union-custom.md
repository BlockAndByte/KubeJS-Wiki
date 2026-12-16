---
layout: wiki
title: "Check the ingredient type for a stick or diamond"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the or result in ingredient.
	const ingredient = Ingredient.of('minecraft:stick').or('minecraft:diamond')
	console.info('ingredient-format-union-custom ' + ingredient.isCustom())
})
```

## What it does

The ingredient for a stick or diamond reports `true` from `isCustom()`. This describes the ingredient implementation, independently of the items’ namespaces.
