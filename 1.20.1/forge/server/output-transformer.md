---
title: "Transform a replacement output"
topic_id: core.server.output-transformer
kind: guide
folders:
  - server_scripts
examples:
  - core.server.output-transformer.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/output-transformer.js`

```javascript
// Transform a replacement output.
ServerEvents.recipes(event => {
	// Transform a replacement output.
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
					// Transform a replacement output.
					input.isInput(r, 'minecraft:iron_ingot'),
					// Transform a replacement output.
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
					// Transform a replacement output.
					output.isOutput(r, 'minecraft:iron_pickaxe'),
					// Transform a replacement output.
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

OutputReplacement.transform called the supplied function for the matching pickaxe. Returning the proposed replacement produced an iron pickaxe. Pair it with a direct ingredient replacement to change both sides of the recipe. In a direct check of the fluid output wrapper, `replaceOutput` called the transformer once with 1,000 mB of water as the original and 250 mB of lava as the replacement. It returned the replacement. No recipe was edited. Calling `replaceOutput` on an output item retained the original count, chance and roll bounds while changing the item. Without an original, the result had no chance or roll bounds. Calling the transformer directly also let the callback copy the count. Calling `replaceOutput()` directly on the output record invoked the callback once and returned the replacement supplied by the callback.
