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

`kubejs/server_scripts/match-one.js`

## Syntax

`r.hasInput(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:stick'` | Item or stack to use. |

`r.hasOutput(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond_pickaxe'` | Item or stack to use. |

Check an ingredient and use `r.hasOutput(item)` for the result. This script also changes the diamond pickaxe recipe and removes the diamond hoe.

## Example

```javascript
// Check one recipe's ingredients and result.
ServerEvents.recipes(event => {
	// Check one recipe's ingredients and result.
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
	// Check one recipe's ingredients and result.
	event.forEachRecipe({ id: 'minecraft:diamond_hoe' }, r => r.remove())
})
```

## What it does

For the diamond pickaxe, `r.hasInput('minecraft:stick')` returned true and gold ingots did not match. The output matched a diamond pickaxe and rejected a diamond hoe. On the loaded recipes, `hasInput()` recognized a diamond for the pickaxe and a birch log for the planks. `hasOutput()` recognized their results. Both checks rejected an apple.
