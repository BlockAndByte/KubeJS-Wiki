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

```javascript
// Check a filter before removing recipes.
ServerEvents.recipes(event => {
	const exact = { id: 'minecraft:diamond_chestplate' }
	const reject = event.customFilter(r => false)
	const single = event.customFilter(r => String(r.id) === 'minecraft:diamond_chestplate')
	const all = event.countRecipes('*')
	console.info(
		'filters ' +
			[
				all > 100,
				event.countRecipes(reject) === all,
				event.countRecipes(single) === all,
				event.countRecipes('-')
			].join('/')
	)
	const make = event.getRecipeFunction('minecraft:crafting_shaped')
	const missing = event.getRecipeFunction('kubejs:no_such_type')
	console.info(
		'lookup ' +
			event.countRecipes(exact) +
			'/' +
			(make != null) +
			'/' +
			(missing == null)
	)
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

Do not pass the result of `event.customFilter(...)` to removal or replacement calls on this build. Both a predicate returning false and a predicate selecting only the diamond chestplate matched every recipe in `countRecipes`.
