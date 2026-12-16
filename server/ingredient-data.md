---
layout: wiki
title: "Match item components"
section: Server scripts
---

**Folder** [`kubejs/server_scripts/`](index.md)

```javascript
// Run this example after the server loads.
ServerEvents.loaded(event => {
	// Create the item stack used below.
	const hoe = Item.of('minecraft:diamond_hoe', { 'minecraft:damage': 7 })
	// Set the initial damage value.
	const damage = { 'minecraft:damage': 7 }
	// Store the with data result in a.
	const a = Ingredient.withData(['minecraft:diamond_hoe'], damage)
	// Store the with data result in b.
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
