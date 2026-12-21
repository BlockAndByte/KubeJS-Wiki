---
title: "Distinguish a recipe function from its schema"
topic_id: core.server.recipe-function-view
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-function-view.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/recipe-function-view.js`

## Syntax

`event.getRecipeFunction(id)`

Compare the callable function with the schema from the namespace. This example also replaces the diamond pickaxe recipe under its original ID.

## Example

```javascript
// Distinguish a recipe function from its schema.
ServerEvents.recipes(event => {
	// Select shaped crafting.
	const id = 'minecraft:crafting_shaped'
	// Look up its callable recipe function.
	const type = event.getRecipeFunction(id)
	// Load the recipe namespace class.
	const NS = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeNamespace')
	// Inspect the schema for the same type.
	const schema = NS.getAll().get('minecraft').get('crafting_shaped').schema
	console.info(
		'callable ' +
			[
				typeof type,
				typeof type.idString,
				typeof type.schemaType,
				schema.recipeType != null
			].join('/')
	)
	// Remove the existing pickaxe recipe.
	event.remove({ id: 'minecraft:diamond_pickaxe' })
	// Rebuild the pickaxe with the vanilla pattern.
	const recipe = event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:diamond_pickaxe', ['DDD', ' S ', ' S '], {
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		})
		.id('minecraft:diamond_pickaxe')
	console.info(
		'access ' +
			[
				typeof recipe.builderFunctions,
				typeof recipe.result,
				typeof recipe.result.componentValue,
				typeof recipe.result.recipe,
				recipe.getType()
			].join('/')
	)
})
// Read the loaded recipe after registration.
ServerEvents.loaded(event => {
	// Look up the pickaxe by its vanilla ID.
	const r = event.server.recipeManager.byKey(Utils.id('minecraft:diamond_pickaxe')).get()
	console.info(
		'actual ' +
			[r.width, r.height, r.getResultItem(event.server.registryAccess()).id].join('/')
	)
})
```

## What it does

The function was callable, but `idString` and `schemaType` were undefined. The new recipe exposed a result function and reported `kubejs:shaped`. The loaded recipe kept its three-by-three pattern and diamond pickaxe output.
