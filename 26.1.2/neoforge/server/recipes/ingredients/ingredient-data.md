---
title: Match item components
topic_id: core.server.ingredient-data
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-data.example
section: Server scripts
related:
  - core.server.ingredient-and
  - core.server.combine-tool-tags
  - core.server.ingredient-read
  - core.server.ingredient-parse
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	// Item ID, component values.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
	// Set the initial damage value.
	const damage = { 'minecraft:damage': 7 }
	// Store the with data result in a.
	// Ingredients, component requirements.
	const a = Ingredient.withData(['minecraft:diamond_hoe'], damage)
	// Store the with data result in b.
	// Ingredients, component requirements, strict matching.
	const b = Ingredient.withData(['minecraft:diamond_hoe'], damage, true)
	console.info(
		'ingredient-data ' +
			(a.test(hoe) +
				' ' +
				a.test(Item.of('minecraft:diamond_hoe')) +
				' ' +
				b.test(hoe) +
				' ' +
				b.test(Item.of('minecraft:diamond_hoe')))
	)
})
```

## What it does

The two-argument filter matched a hoe with seven damage points and rejected a fresh hoe. The `true` overload rejected both test stacks.
