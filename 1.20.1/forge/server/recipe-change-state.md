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

`kubejs/server_scripts/recipe-change-state.js`

## Syntax

`orig.hasChanged()`

Check the original hoe before and after changing its group. The script also replaces the birch planks recipe.

## Example

```javascript
// Tell whether a recipe was edited.
ServerEvents.recipes(event => {
	// Resolve the original hoe ID.
	const key = Utils.id('minecraft:diamond_hoe')
	// Look up the original recipe.
	const orig = event.originalRecipes.get(key)
	// Record the queue size.
	const start = event.addedRecipes.size()
	console.info(
		'original ' +
			[
				orig.newRecipe,
				orig.changed,
				orig.originalJson == null,
				event.takenIds.containsKey(key),
				event.failedCount.get()
			].join('/')
	)
	orig.group('tools')
	console.info(
		'edit ' +
			[orig.newRecipe, orig.changed, orig.hasChanged()].join('/')
	)
	// Remove the vanilla planks recipe.
	event.remove({ id: 'minecraft:birch_planks' })
	// Add a replacement with the same ID.
	const added = event
		// Pass the result and ingredient list.
		.shapeless('4x minecraft:birch_planks', ['#minecraft:birch_logs'])
		.id('minecraft:birch_planks')
	console.info(
		'added ' +
			[
				added.newRecipe,
				added.changed,
				event.addedRecipes.size() - start,
				event.originalRecipes.containsKey(Utils.id('minecraft:birch_planks'))
			].join('/')
	)
})
// Check both recipes after loading.
ServerEvents.loaded(event => {
	// Access the final recipe manager.
	const recipes = event.server.recipeManager
	console.info(
		'read ' +
			[
				recipes.byKey(Utils.id('minecraft:diamond_hoe')).get().group,
				recipes
					.byKey(Utils.id('minecraft:birch_planks'))
					.get()
					.getResultItem(event.server.registryAccess()).count
			].join('/')
	)
})
```

## What it does

The original hoe started with `newRecipe` and `changed` both false. Setting its group to `tools` made `changed` and `hasChanged()` true. The loaded recipe retained that group.
