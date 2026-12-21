---
title: "Derive a recipe name from the input"
topic_id: core.server.recipe-input-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-input-id.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/recipe-input-id.js`

## Syntax

`s.uniqueInputId(i)`

Pass the ingredient key and read the first name. The `strategies` line compares three names without renaming the loaded recipe.

## Example

```javascript
// Derive a recipe name from the input.
ServerEvents.recipes(event => {
	// Derive a recipe name from the input.
	event.forEachRecipe({ id: 'minecraft:iron_ingot_from_smelting_raw_iron' }, r => {
		// Load the recipe schema class.
		const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
		// Select the raw iron ingredient key.
		const i = r.getAllValueMap().get('ingredient').key
		// Select the ingot result key.
		const o = r.getAllValueMap().get('result').key
		// Derive a recipe name from the input.
		const s = new Schema(o, i)
		// Generate a name from the input.
		const input = s.uniqueInputId(i).uniqueIdFunction.apply(r)
		// Generate a name from the output.
		const output = s.uniqueOutputId(o).uniqueIdFunction.apply(r)
		// Combine both names with a custom function.
		const custom = s
			.uniqueId(recipe => 'from_' + input + '_to_' + output)
			.uniqueIdFunction.apply(r)
		console.info('strategies ' + [input, output, custom].join('/'))
	})
})
// Check the vanilla recipe after loading.
ServerEvents.loaded(event => {
	// Look up the original iron smelting ID.
	const r = event.server.recipeManager
		.byKey(Utils.id('minecraft:iron_ingot_from_smelting_raw_iron'))
		.get()
	console.info(
		'vanilla ' +
			[
				r.ingredients.get(0).test(Item.of('minecraft:raw_iron')),
				r.getResultItem(event.server.registryAccess()).id
			].join('/')
	)
})
```

## What it does

On a separate schema using the iron smelting keys, `schema.uniqueInputId(inputKey)` selected the first matching input and generated `raw_iron`.
