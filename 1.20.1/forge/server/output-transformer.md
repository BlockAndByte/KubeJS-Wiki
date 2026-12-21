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

`kubejs/server_scripts/output-transformer.js`

## Syntax

`r.replaceOutput('minecraft:diamond_pickaxe', b)`

Match the original result and pass the wrapped replacement. The callback receives the recipe, match, old output and proposed output in that order.

## Example

```javascript
// Transform a replacement output.
ServerEvents.recipes(event => {
	// Transform a replacement output.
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
					// Transform a replacement output.
					input.isInput(r, 'minecraft:iron_ingot'),
					// Transform a replacement output.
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
					// Transform a replacement output.
					output.isOutput(r, 'minecraft:iron_pickaxe'),
					// Transform a replacement output.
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

The output callback returns the proposed iron pickaxe. The example also replaces diamonds with iron ingots directly. Look for both changes on the `saved` line.
