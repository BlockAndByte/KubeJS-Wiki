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

`kubejs/server_scripts/recipe-tracking.js`

## Syntax

`event.addedRecipes.size()`

Compare the additions before and after replacing birch planks. Check `event.originalRecipes` separately for the original ID.

## Example

```javascript
// Compare original and newly added recipes.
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

After removing the birch planks recipe and adding a replacement with the same ID, `originalRecipes` still contained the original ID. The `addedRecipes` collection grew by one and the replacement reported both `newRecipe` and `changed`. The final result was four birch planks.
