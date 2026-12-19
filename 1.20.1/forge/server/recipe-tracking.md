---
title: "Compare original and newly added recipes"
topic_id: core.server.recipe-tracking
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-tracking.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-tracking.js`

```javascript
// Compare original and newly added recipes.
ServerEvents.recipes(event => {
	const key = Utils.id('minecraft:diamond_hoe')
	const orig = event.originalRecipes.get(key)
	const start = event.addedRecipes.size()
	console.info(
		'CORE1201 original ' +
			[
				orig.newRecipe,
				orig.changed,
				orig.originalJson == null,
				event.takenIds.containsKey(key),
				event.failedCount.get()
			].join('/') +
			' END'
	)
	orig.group('tools')
	console.info(
		'CORE1201 edit ' +
			[orig.newRecipe, orig.changed, orig.hasChanged()].join('/') +
			' END'
	)
	event.remove({ id: 'minecraft:birch_planks' })
	const added = event
		// Pass the result and ingredient list.
		.shapeless('4x minecraft:birch_planks', ['#minecraft:birch_logs'])
		.id('minecraft:birch_planks')
	console.info(
		'CORE1201 added ' +
			[
				added.newRecipe,
				added.changed,
				event.addedRecipes.size() - start,
				event.originalRecipes.containsKey(Utils.id('minecraft:birch_planks'))
			].join('/') +
			' END'
	)
})
ServerEvents.loaded(event => {
	const recipes = event.server.recipeManager
	console.info(
		'CORE1201 read ' +
			[
				recipes.byKey(Utils.id('minecraft:diamond_hoe')).get().group,
				recipes
					.byKey(Utils.id('minecraft:birch_planks'))
					.get()
					.getResultItem(event.server.registryAccess()).count
			].join('/') +
			' END'
	)
})
```

## What it does

After removing the birch planks recipe and adding a replacement with the same ID, `originalRecipes` still contained the original ID. The `addedRecipes` collection grew by one and the replacement reported both `newRecipe` and `changed`. The final result was four birch planks.
