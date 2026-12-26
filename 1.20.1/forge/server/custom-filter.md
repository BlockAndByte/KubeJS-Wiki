---
title: "Check a filter before removing recipes"
topic_id: core.recipes.custom-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.custom-filter.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/custom-filter.js`

## Syntax

`event.customFilter(predicate)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `predicate` | `r => { … }` | Decides which values match. |

Compare the count against the wildcard before trusting a filter. The script removes and recreates the chestplate by exact ID only.

## Example

```javascript
// Check a filter before removing recipes.
ServerEvents.recipes(event => {
	// Select the diamond chestplate by ID.
	const exact = { id: 'minecraft:diamond_chestplate' }
	// Create a predicate that refuses every recipe.
	const reject = event.customFilter(r => false)
	// Try selecting only the chestplate.
	const single = event.customFilter(r => String(r.id) === 'minecraft:diamond_chestplate')
	// Count all recipes for comparison.
	const all = event.countRecipes('*')
	console.info(
		'filters ' +
			[
				all > 100,
				// Compare the rejecting filter with the total.
				event.countRecipes(reject) === all,
				// Compare the one-ID predicate with the total.
				event.countRecipes(single) === all,
				// Count the empty filter.
				event.countRecipes('-')
			].join('/')
	)
	// Get the shaped recipe constructor.
	const make = event.getRecipeFunction('minecraft:crafting_shaped')
	// Request an unknown recipe type.
	const missing = event.getRecipeFunction('kubejs:no_such_type')
	console.info(
		'lookup ' +
			// Check the exact ID and both lookups.
			event.countRecipes(exact) +
			'/' +
			(make != null) +
			'/' +
			(missing == null)
	)
	// Remove only the chestplate before rebuilding it.
	event.remove(exact)
	// Check a filter before removing recipes.
	make('minecraft:diamond_chestplate', ['D D', 'DDD', 'DDD'], { D: 'minecraft:diamond' })
		.id('minecraft:diamond_chestplate')
		.group('armor')
})
```

## What it does

Use an explicit ID and check the count before removing a recipe. The object `{id:'minecraft:diamond_chestplate'}` matched exactly one recipe. The wildcard `'*'` counted all recipes and `'-'` counted none.

## Issues

> Do not pass the result of `event.customFilter(...)` to removal or replacement calls on this build. Both a predicate returning false and a predicate selecting only the diamond chestplate matched every recipe in `countRecipes`.
