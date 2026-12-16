---
layout: wiki
title: "Exclude an item from a tag"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Store the except result in other.
	const other = Ingredient.of('#minecraft:planks').except('minecraft:oak_planks')
	console.info(
		'ingredient-except ' +
			(Ingredient.of('#minecraft:planks').test(Item.of('minecraft:spruce_planks')) +
				' ' +
				other.test(Item.of('minecraft:oak_planks')) +
				' ' +
				other.test(Item.of('minecraft:spruce_planks')))
	)
})
```

## What it does

First checks that spruce is in the tag. Removing oak from this ingredient leaves spruce available.
