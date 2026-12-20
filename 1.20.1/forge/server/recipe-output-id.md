---
title: "Derive a recipe name from the output"
topic_id: core.server.recipe-output-id
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-output-id.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/recipe-output-id.js`

```javascript
// Derive a recipe name from the output.
ServerEvents.recipes(event => {
	// Derive a recipe name from the output.
	event.forEachRecipe({ id: 'minecraft:iron_ingot_from_smelting_raw_iron' }, r => {
		const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
		const i = r.getAllValueMap().get('ingredient').key
		const o = r.getAllValueMap().get('result').key
		// Derive a recipe name from the output.
		const s = new Schema(o, i)
		const input = s.uniqueInputId(i).uniqueIdFunction.apply(r)
		const output = s.uniqueOutputId(o).uniqueIdFunction.apply(r)
		const custom = s
			.uniqueId(recipe => 'from_' + input + '_to_' + output)
			.uniqueIdFunction.apply(r)
		console.info('strategies ' + [input, output, custom].join('/'))
	})
})
ServerEvents.loaded(event => {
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

`schema.uniqueOutputId(resultKey)` generated `iron_ingot` from the vanilla iron smelting result.
