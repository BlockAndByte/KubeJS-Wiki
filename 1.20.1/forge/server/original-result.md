---
title: "Read the original recipe result"
topic_id: core.recipes.original-result
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.original-result.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/original-result.js`

```javascript
// Read the original recipe result.
ServerEvents.recipes(event => {
	// Read the original recipe result.
	event.forEachRecipe({ id: 'minecraft:diamond_pickaxe' }, r => {
		const before = r.hasChanged()
		console.info(
			'CORE1201 match ' +
				[
					r.hasInput('minecraft:stick'),
					r.hasInput('minecraft:gold_ingot'),
					r.hasOutput('minecraft:diamond_pickaxe'),
					r.hasOutput('minecraft:diamond_hoe')
				].join('/') +
				' END'
		)
		console.info(
			'CORE1201 components ' +
				[r.inputValues().length > 0, r.outputValues().length > 0].join('/') +
				' END'
		)
		// Pass the recipe filter, old input and replacement.
		const input = r.replaceInput('minecraft:diamond', 'minecraft:iron_ingot')
		// Pass the recipe filter, old result and replacement.
		const output = r.replaceOutput('minecraft:diamond_pickaxe', 'minecraft:iron_pickaxe')
		console.info(
			'CORE1201 changed ' + [before, input, output, r.hasChanged()].join('/') + ' END'
		)
		console.info(
			'CORE1201 original ' +
				[
					r.originalRecipeResult.id,
					r.originalRecipeIngredients.size(),
					r.originalRecipe.id
				].join('/') +
				' END'
		)
	})
	// Read the original recipe result.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => r.remove())
})
```

## What it does

After replacing the diamond pickaxe with an iron pickaxe, `r.originalRecipeResult.id` still returned `minecraft:diamond_pickaxe`. The original ingredient list had nine grid positions. The final recipe manager returned the iron pickaxe.
