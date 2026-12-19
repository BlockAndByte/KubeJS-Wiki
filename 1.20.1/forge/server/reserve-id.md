---
title: "Reserve a recipe identifier"
topic_id: core.recipes.reserve-id
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.reserve-id.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/reserve-id.js`

```javascript
// Reserve a recipe identifier.
ServerEvents.recipes(event => {
	const Recipe = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeJS')
	event.printTypes()
	event.printAllTypes()
	event.printExamples('minecraft:crafting_shaped')
	const original = Recipe.itemErrors
	event.setItemErrors(true)
	const strict = Recipe.itemErrors
	event.setItemErrors(original)
	const filter = { id: 'minecraft:diamond_hoe' }
	// Reserve a recipe identifier.
	event.stage(filter, 'gardener')
	// Reserve a recipe identifier.
	event.forEachRecipe(filter, recipe => {
		// Reserve a recipe identifier.
		const a = event.takeId(recipe, 'kubejs:', 'tool')
		// Reserve a recipe identifier.
		const b = event.takeId(recipe, 'kubejs:', 'tool')
		console.info(
			'CORE1201 reserved ' +
				[a, b, recipe.json.get('kubejs:stage').asString].join('/') +
				' END'
		)
	})
	console.info(
		'CORE1201 strict ' + [strict, Recipe.itemErrors === original].join('/') + ' END'
	)
})
```

## What it does

Passing a recipe, the prefix `kubejs:` and the name `tool` to `event.takeId()` twice returned `kubejs:tool` and `kubejs:tool_2`.
