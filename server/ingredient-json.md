---
layout: wiki
title: "Read a single ingredient from JSON"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the or throw result in match.
	const match = Ingredient.parseJson('minecraft:stick').getOrThrow()
	console.info(
		'ingredient-json ' +
			(match.test(Item.of('minecraft:stick')) +
				' / ' +
				match.test(Item.of('minecraft:stone')))
	)
})
```

## What it does

The JSON string represents a stick. The resulting ingredient accepts a stick and rejects stone.
