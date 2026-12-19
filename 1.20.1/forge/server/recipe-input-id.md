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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-input-id.js`

```javascript
// Derive a recipe name from the input.
ServerEvents.recipes(event => {
	// Derive a recipe name from the input.
	event.forEachRecipe({ id: 'minecraft:iron_ingot_from_smelting_raw_iron' }, r => {
		const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
		const i = r.getAllValueMap().get('ingredient').key
		const o = r.getAllValueMap().get('result').key
		// Derive a recipe name from the input.
		const s = new Schema(o, i)
		const input = s.uniqueInputId(i).uniqueIdFunction.apply(r)
		const output = s.uniqueOutputId(o).uniqueIdFunction.apply(r)
		const custom = s
			.uniqueId(recipe => 'from_' + input + '_to_' + output)
			.uniqueIdFunction.apply(r)
		console.info('CORE1201 strategies ' + [input, output, custom].join('/') + ' END')
	})
})
ServerEvents.loaded(event => {
	const r = event.server.recipeManager
		.byKey(Utils.id('minecraft:iron_ingot_from_smelting_raw_iron'))
		.get()
	console.info(
		'CORE1201 vanilla ' +
			[
				r.ingredients.get(0).test(Item.of('minecraft:raw_iron')),
				r.getResultItem(event.server.registryAccess()).id
			].join('/') +
			' END'
	)
})
```

## What it does

On a separate schema using the iron smelting keys, `schema.uniqueInputId(inputKey)` selected the first matching input and generated `raw_iron`.
