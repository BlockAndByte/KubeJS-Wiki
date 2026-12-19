---
title: "Check a recipe function for createRecipe"
topic_id: core.server.recipe-type-exposure
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-type-exposure.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-type-exposure.js`

```javascript
// Check a recipe function for createRecipe.
ServerEvents.recipes(event => {
	const f = event.getRecipeFunction('minecraft:crafting_shapeless')
	const create = typeof f.createRecipe === 'function'
	console.info('CORE1201 api ' + create + ' END')
	if (create) {
		event.remove({ id: 'minecraft:birch_planks' })
		f.createRecipe(['4x minecraft:birch_planks', ['#minecraft:birch_logs']])
			.group('planks')
			.id('minecraft:birch_planks')
	}
})
ServerEvents.loaded(event => {
	const s = event.server
	const r = s.recipeManager.byKey(Utils.id('minecraft:birch_planks')).get()
	const result = r.getResultItem(s.registryAccess())
	console.info(
		'CORE1201 boards ' +
			[
				result.id,
				result.count,
				r.group,
				r.ingredients.get(0).test(Item.of('minecraft:birch_log'))
			].join('/') +
			' END'
	)
})
```

## What it does

The function returned by event.getRecipeFunction for minecraft:crafting_shapeless did not expose createRecipe as a JavaScript method. This check left the vanilla birch planks recipe intact.
