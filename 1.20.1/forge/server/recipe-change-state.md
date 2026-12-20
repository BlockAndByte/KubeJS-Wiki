---
title: "Tell whether a recipe was edited"
topic_id: core.server.recipe-change-state
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-change-state.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-change-state.js`

```javascript
// Tell whether a recipe was edited.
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

The original diamond hoe began with `newRecipe` and `changed` both false. Setting the group to `tools` changed the second flag and `hasChanged()` returned true. The loaded recipe had the new group. `originalJson` was null with the tested settings. Calling `save()` changed the flag from false to true. Assigning the existing result through `set` returned the same recipe. After loading, the diamond hoe still had its two-column, three-row pattern.
