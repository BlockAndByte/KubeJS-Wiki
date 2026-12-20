---
title: "Replace an ingredient without a transformer"
topic_id: core.server.input-transformer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.input-transformer.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/input-transformer.js`

```javascript
// Replace an ingredient without a transformer.
ServerEvents.recipes(event => {
	// Replace an ingredient without a transformer.
	event.forEachRecipe({ id: 'minecraft:diamond_pickaxe' }, r => {
		const I = Java.loadClass('dev.latvian.mods.kubejs.recipe.InputReplacement')
		const O = Java.loadClass('dev.latvian.mods.kubejs.recipe.OutputReplacement')
		const iron = I.of('minecraft:iron_ingot')
		const tool = O.of('minecraft:iron_pickaxe')
		const seen = []
		const a = iron.transform((recipe, match, old, value) => {
			seen.push('input')
			return value
		})
		const b = tool.transform((recipe, match, old, value) => {
			seen.push('output')
			return value
		})
		console.info(
			'CORE1201 records ' +
				[
					a.with() === iron,
					b.with() === tool,
					a.transformer() != null,
					b.transformer() != null,
					seen.length
				].join('/') +
				' END'
		)
		const input = r.getAllValueMap().get('key').copy()
		const output = r.getAllValueMap().get('result').copy()
		// Pass the recipe filter, old input and replacement.
		const x = input.replaceInput(r, 'minecraft:diamond', a)
		console.info(
			'CORE1201 input ' +
				[
					x,
					seen.length,
					// Replace an ingredient without a transformer.
					input.isInput(r, 'minecraft:iron_ingot'),
					// Replace an ingredient without a transformer.
					input.isInput(r, 'minecraft:diamond')
				].join('/') +
				' END'
		)
		// Pass the recipe filter, old result and replacement.
		const y = output.replaceOutput(r, 'minecraft:diamond_pickaxe', b)
		console.info(
			'CORE1201 output ' +
				[
					y,
					seen.join(','),
					// Replace an ingredient without a transformer.
					output.isOutput(r, 'minecraft:iron_pickaxe'),
					// Replace an ingredient without a transformer.
					output.isOutput(r, 'minecraft:diamond_pickaxe')
				].join('/') +
				' END'
		)
		// Pass the recipe filter, old input and replacement.
		const direct = r.replaceInput('minecraft:diamond', iron)
		// Pass the recipe filter, old result and replacement.
		const result = r.replaceOutput('minecraft:diamond_pickaxe', b)
		console.info('CORE1201 live ' + [direct, result, seen.join(',')].join('/') + ' END')
	})
})
ServerEvents.loaded(event => {
	const s = event.server
	const r = s.recipeManager.byKey(Utils.id('minecraft:diamond_pickaxe')).get()
	console.info(
		'CORE1201 saved ' +
			[
				r.getResultItem(s.registryAccess()).id,
				r.ingredients.get(0).test(Item.of('minecraft:iron_ingot'))
			].join('/') +
			' END'
	)
})
```

## What it does

Pass the replacement directly to replaceInput. The loaded pickaxe recipe accepted iron ingots and returned an iron pickaxe. Calling the fluid input wrapper’s `replaceInput` directly returned that wrapper. The callback never ran. This check exercised the wrapper without editing a recipe. Calling `replaceInput` on a single iron input with a three-diamond original returned three iron ingots. The replacement template stayed at one. Calling the transformer directly also passed the original count to its callback. Calling `replaceInput()` directly on the transformer record returned the same record without invoking the callback. This differs from passing the record to the recipe component as in the example.

## Issues

The InputReplacement.transform callback did not run. The copied input reported a change but matched neither diamonds nor iron ingots. In the loaded recipe test the empty ingredient prevented the pickaxe recipe from loading. Use a direct replacement instead.
