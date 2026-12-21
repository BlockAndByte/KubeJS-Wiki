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

`kubejs/server_scripts/reserve-id.js`

## Syntax

`event.takeId(recipe, prefix, name)`

Supply the selected recipe, namespace prefix and desired path. The example also sets a stage marker on the hoe.

## Example

```javascript
// Reserve a recipe identifier.
ServerEvents.recipes(event => {
	// Load the recipe settings.
	const Recipe = Java.loadClass('dev.latvian.mods.kubejs.recipe.RecipeJS')
	// Print used types.
	event.printTypes()
	// Print all available types.
	event.printAllTypes()
	// Sample shaped recipes.
	event.printExamples('minecraft:crafting_shaped')
	// Remember the item error flag.
	const original = Recipe.itemErrors
	// Enable item errors.
	event.setItemErrors(true)
	// Read back the enabled flag.
	const strict = Recipe.itemErrors
	// Restore the previous setting.
	event.setItemErrors(original)
	// Select the diamond hoe.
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
			'reserved ' +
				[a, b, recipe.json.get('kubejs:stage').asString].join('/')
		)
	})
	console.info(
		'strict ' + [strict, Recipe.itemErrors === original].join('/')
	)
})
```

## What it does

Passing a recipe, the prefix `kubejs:` and the name `tool` to `event.takeId()` twice returned `kubejs:tool` and `kubejs:tool_2`.
