---
title: "Find ingredients on the grid"
topic_id: core.recipes.find-grid-items
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.find-grid-items.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/find-grid-items.js`

```javascript
// Find ingredients on the grid.
ServerEvents.recipes(event => {
	// Find ingredients on the grid.
	Ingredient.registerCustomIngredientAction('return_stick', (old, index, grid) => {
		console.info('CORE1201 action ' + old.id + '/' + index + ' END')
		return old.copy()
	})
	event.remove({ id: 'minecraft:diamond_hoe' })
	event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:diamond_hoe', ['DD', ' S', ' S'], {
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		})
		// Find ingredients on the grid.
		.customIngredientAction({ item: 'minecraft:stick', index: 4 }, 'return_stick')
		.modifyResult((grid, result) => {
			console.info(
				'CORE1201 size ' +
					grid.width +
					'/' +
					grid.height +
					'/' +
					(grid.menu != null) +
					'/' +
					(grid.player != null) +
					' END'
			)
			console.info(
				'CORE1201 find ' +
					grid.get(0).id +
					'/' +
					grid.find('minecraft:stick').id +
					'/' +
					// Find ingredients on the grid.
					grid.find('minecraft:diamond', 1).id +
					'/' +
					// Find ingredients on the grid.
					grid.find('minecraft:diamond', 2).isEmpty() +
					' END'
			)
			console.info(
				'CORE1201 all ' +
					grid.findAll().size() +
					'/' +
					grid.findAll().filter(x => x.isEmpty()).length +
					'/' +
					grid.findAll('minecraft:stick').size() +
					' END'
			)
			result.damageValue = 3
			return result
		})
		.id('kubejs:dynamic_hoe')
})
```

## What it does

On a 3 by 3 grid, `grid.findAll()` returned nine stacks including five empty slots. Passing `'minecraft:stick'` returned two sticks. With the same two diamonds present, `grid.find('minecraft:diamond', 1)` found the second and skipping two returned an empty stack. The 3×3 view kept the original menu and player. Reading slot 4 returned the center stick.
