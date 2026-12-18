---
title: Check possible ingredient values
topic_id: core.server.ingredient-like
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-like.example
section: Server scripts
related:
  - core.server.ingredient-format-except
  - core.server.ingredient-format-tag
  - core.server.ingredient-format-simple-custom
  - core.server.ingredient-format-union-custom
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in ingredient.
	const ingredient = Ingredient.of('minecraft:diamond')
	console.info(
		'ingredient-like ' +
			[ingredient, 'minecraft:diamond', 3, null]
				.map(v => Ingredient.isIngredientLike(v))
				.join(', ')
	)
})
```

## What it does

Returns `true` for the constructed ingredient and `false` for a string ID, a number and `null`.
