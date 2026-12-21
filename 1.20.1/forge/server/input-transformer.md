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

`kubejs/server_scripts/input-transformer.js`

## Syntax

`r.replaceInput('minecraft:diamond', iron)`

Pass the ingredient to match and the direct replacement. The earlier `input.replaceInput` call tests a transformer on a copy. Only the direct input change is applied to the recipe.

## Example

```javascript
// Replace an ingredient without a transformer.
ServerEvents.recipes(event => {
	// Replace an ingredient without a transformer.
	event.forEachRecipe({ id: 'minecraft:diamond_pickaxe' }, r => {
		// Load the ingredient replacement factory.
		const I = Java.loadClass('dev.latvian.mods.kubejs.recipe.InputReplacement')
		// Load the result replacement factory.
		const O = Java.loadClass('dev.latvian.mods.kubejs.recipe.OutputReplacement')
		// Use iron ingots for the head.
		const iron = I.of('minecraft:iron_ingot')
		// Select the iron pickaxe result.
		const tool = O.of('minecraft:iron_pickaxe')
		// Record which callbacks run.
		const seen = []
		// Wrap the ingot replacement to trace input calls.
		const a = iron.transform((recipe, match, old, value) => {
			seen.push('input')
			return value
		})
		// Wrap the tool replacement to trace output calls.
		const b = tool.transform((recipe, match, old, value) => {
			seen.push('output')
			return value
		})
		console.info(
			'records ' +
				[
					a.with() === iron,
					b.with() === tool,
					a.transformer() != null,
					b.transformer() != null,
					seen.length
				].join('/')
		)
		// Copy the keys for an isolated input check.
		const input = r.getAllValueMap().get('key').copy()
		// Copy the result for an isolated output check.
		const output = r.getAllValueMap().get('result').copy()
		// Supply the recipe, then the input to match and its replacement.
		const x = input.replaceInput(r, 'minecraft:diamond', a)
		console.info(
			'input ' +
				[
					x,
					seen.length,
					// Replace an ingredient without a transformer.
					input.isInput(r, 'minecraft:iron_ingot'),
					// Replace an ingredient without a transformer.
					input.isInput(r, 'minecraft:diamond')
				].join('/')
		)
		// Supply the recipe, then the output to match and its replacement.
		const y = output.replaceOutput(r, 'minecraft:diamond_pickaxe', b)
		console.info(
			'output ' +
				[
					y,
					seen.join(','),
					// Replace an ingredient without a transformer.
					output.isOutput(r, 'minecraft:iron_pickaxe'),
					// Replace an ingredient without a transformer.
					output.isOutput(r, 'minecraft:diamond_pickaxe')
				].join('/')
		)
		// Supply the input to match and its replacement.
		const direct = r.replaceInput('minecraft:diamond', iron)
		// Supply the output to match and its replacement.
		const result = r.replaceOutput('minecraft:diamond_pickaxe', b)
		console.info('live ' + [direct, result, seen.join(',')].join('/'))
	})
})
// Inspect the recipe after loading.
ServerEvents.loaded(event => {
	// Access the active server.
	const s = event.server
	// Retrieve the edited pickaxe by its original ID.
	const r = s.recipeManager.byKey(Utils.id('minecraft:diamond_pickaxe')).get()
	console.info(
		'saved ' +
			[
				r.getResultItem(s.registryAccess()).id,
				r.ingredients.get(0).test(Item.of('minecraft:iron_ingot'))
			].join('/')
	)
})
```

## What it does

The loaded pickaxe recipe accepts iron ingots and returns an iron pickaxe. The `saved` line checks both changes.

## Issues

> The InputReplacement.transform callback did not run. The copied input reported a change but matched neither diamonds nor iron ingots. In the loaded recipe test the empty ingredient prevented the pickaxe recipe from loading. Use a direct replacement instead.
