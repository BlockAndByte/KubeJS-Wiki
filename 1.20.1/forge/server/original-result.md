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

`kubejs/server_scripts/original-result.js`

## Syntax

`r.originalRecipeResult.id`

Read the original output ID after both replacement calls. This script also changes the diamond pickaxe recipe and removes the diamond hoe.

## Example

```javascript
// Read the original recipe result.
ServerEvents.recipes(event => {
	// Read the original recipe result.
	event.forEachRecipe({ id: 'minecraft:diamond_pickaxe' }, r => {
		// Read the change flag before editing.
		const before = r.hasChanged()
		console.info(
			'match ' +
				[
					r.hasInput('minecraft:stick'),
					r.hasInput('minecraft:gold_ingot'),
					r.hasOutput('minecraft:diamond_pickaxe'),
					r.hasOutput('minecraft:diamond_hoe')
				].join('/')
		)
		console.info(
			'components ' +
				[r.inputValues().length > 0, r.outputValues().length > 0].join('/')
		)
		// Supply the input to match and its replacement.
		const input = r.replaceInput('minecraft:diamond', 'minecraft:iron_ingot')
		// Supply the output to match and its replacement.
		const output = r.replaceOutput('minecraft:diamond_pickaxe', 'minecraft:iron_pickaxe')
		console.info(
			'changed ' + [before, input, output, r.hasChanged()].join('/')
		)
		console.info(
			'original ' +
				[
					r.originalRecipeResult.id,
					r.originalRecipeIngredients.size(),
					r.originalRecipe.id
				].join('/')
		)
	})
	// Read the original recipe result.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => r.remove())
})
```

## What it does

After replacing the diamond pickaxe with an iron pickaxe, `r.originalRecipeResult.id` still returned `minecraft:diamond_pickaxe`. The original ingredient list had nine grid positions. The final recipe manager returned the iron pickaxe.
