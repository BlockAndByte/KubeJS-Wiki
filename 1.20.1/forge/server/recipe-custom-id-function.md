---
title: "Choose a recipe naming function"
topic_id: core.server.recipe-custom-id-function
kind: guide
folders:
  - server_scripts
examples:
  - core.server.recipe-custom-id-function.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/recipe-custom-id-function.js`

```javascript
// Choose a recipe naming function.
ServerEvents.recipes(event => {
	// Choose a recipe naming function.
	event.forEachRecipe({ id: 'minecraft:iron_ingot_from_smelting_raw_iron' }, r => {
		const Schema = Java.loadClass('dev.latvian.mods.kubejs.recipe.schema.RecipeSchema')
		const i = r.getAllValueMap().get('ingredient').key
		const o = r.getAllValueMap().get('result').key
		// Choose a recipe naming function.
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

`schema.uniqueId(callback)` installed a custom naming function. Calling that function on the iron smelting recipe returned `from_raw_iron_to_iron_ingot`. The existing recipe kept its original ID.
