---
layout: wiki
title: "Require planks from a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the of tag result in two.
	const two = SizedIngredient.ofTag('minecraft:planks', 2)
	// Store the of result in other.
	const other = SizedIngredient.of(Ingredient.of('minecraft:stick'), 2)
	// Store the of result in copy.
	const copy = SizedIngredient.of(other)
	console.info(
		'ingredient-sized-tag ' +
			(two.test(Item.of('minecraft:oak_planks', 2)) +
				' ' +
				two.test(Item.of('minecraft:oak_planks')) +
				' ' +
				copy.count())
	)
})
```

## What it does

The planks filter accepted two oak planks and rejected one. Copying the two-stick ingredient preserved its required count.
