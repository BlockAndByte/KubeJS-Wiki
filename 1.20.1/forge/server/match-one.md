---
title: "Check one recipe's ingredients and result"
topic_id: core.recipes.match-one
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.match-one.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/match-one.js`

```javascript
// Check one recipe's ingredients and result.
ServerEvents.recipes(event => {
	// Check one recipe's ingredients and result.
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
	// Check one recipe's ingredients and result.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => r.remove())
})
```

## What it does

For the diamond pickaxe, `r.hasInput('minecraft:stick')` returned true and gold ingots did not match. The output matched a diamond pickaxe and rejected a diamond hoe. On the loaded recipes, `hasInput()` recognized a diamond for the pickaxe and a birch log for the planks. `hasOutput()` recognized their results. Both checks rejected an apple.
