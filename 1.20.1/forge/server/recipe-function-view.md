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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-function-view.js`

```javascript
// Distinguish a recipe function from its schema.
ServerEvents.recipes(event => {
	const id = 'minecraft:crafting_shaped'
	const type = event.getRecipeFunction(id)
	const NS = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeNamespace')
	const schema = NS.getAll().get('minecraft').get('crafting_shaped').schema
	console.info(
		'CORE1201 callable ' +
			[
				typeof type,
				typeof type.idString,
				typeof type.schemaType,
				schema.recipeType != null
			].join('/') +
			' END'
	)
	event.remove({ id: 'minecraft:diamond_pickaxe' })
	const recipe = event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:diamond_pickaxe', ['DDD', ' S ', ' S '], {
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		})
		.id('minecraft:diamond_pickaxe')
	console.info(
		'CORE1201 access ' +
			[
				typeof recipe.builderFunctions,
				typeof recipe.result,
				typeof recipe.result.componentValue,
				typeof recipe.result.recipe,
				recipe.getType()
			].join('/') +
			' END'
	)
})
ServerEvents.loaded(event => {
	const r = event.server.recipeManager.byKey(Utils.id('minecraft:diamond_pickaxe')).get()
	console.info(
		'CORE1201 actual ' +
			[r.width, r.height, r.getResultItem(event.server.registryAccess()).id].join('/') +
			' END'
	)
})
```

## What it does

`event.getRecipeFunction("minecraft:crafting_shaped")` produced a callable function. Its `idString` and `schemaType` fields were undefined. The shaped diamond pickaxe returned by `event.shaped()` exposed a `result` function and reported `kubejs:shaped` from `getType()`. The loaded recipe retained its three rows, three columns and diamond pickaxe output. Both a newly constructed recipe function and the function from `getRecipeFunction()` were callable. Sixteen Java members, including `createRecipe`, `getMod` and `toString`, were undefined on both. Calling the constructed function produced the nine-slot diamond pickaxe recipe.
