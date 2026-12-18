---
title: Accept either ingredient
topic_id: core.server.ingredient-or
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-or.example
section: Server scripts
related:
  - core.server.ingredient-count
  - core.server.ingredient-format-simple
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of result in stick.
	const stick = Ingredient.of('minecraft:stick')
	// Store the or result in either.
	const either = stick.or('minecraft:diamond')
	console.info(
		'ingredient-or ' +
			['stick', 'diamond', 'coal']
				.map(id => either.test(Item.of('minecraft:' + id)))
				.join(', ')
	)
})
```

## What it does

Accepts a stick or a diamond and rejects coal.
