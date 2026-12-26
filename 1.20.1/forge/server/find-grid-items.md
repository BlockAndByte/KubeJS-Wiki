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

`kubejs/server_scripts/find-grid-items.js`

This example also changes the hoe’s damage and registers a return action for the center stick. Use it separately from [Change the crafted stack](modify-result.md), which uses the same recipe ID.

## Syntax

`grid.find(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Value to locate among the available entries. |

`grid.find(ingredient, skip)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:diamond'` | Match this ingredient when searching the grid. |
| `skip` | `1` | Number of matching slots to skip before returning a match. |

`grid.find(ingredient, skip).isEmpty()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:diamond'` | Match this ingredient when searching the grid. |
| `skip` | `2` | Number of matching slots to skip before returning a match. |

`grid.get(index)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `index` | `0` | Position in the collection. |

`grid.findAll().size()`

`grid.findAll().filter(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `x => { … }` | Decides which values match. |

`grid.findAll(value).size()`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:stick'` | Value to locate among the available entries. |

Inside `modifyResult`, pass the ingredient to find. The optional second argument skips that many matches. `grid.get(index)` reads a specific slot instead. `grid.findAll()` includes empty slots unless you supply an ingredient.

## Example

```javascript
// Find ingredients on the grid.
ServerEvents.recipes(event => {
	// Find ingredients on the grid.
	Ingredient.registerCustomIngredientAction('return_stick', (old, index, grid) => {
		console.info('action ' + old.id + '/' + index)
		return old.copy()
	})
	// Remove the vanilla recipe before adding its replacement.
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
				'size ' +
					grid.width +
					'/' +
					grid.height +
					'/' +
					(grid.menu != null) +
					'/' +
					(grid.player != null)
			)
			console.info(
				'find ' +
					grid.get(0).id +
					'/' +
					grid.find('minecraft:stick').id +
					'/' +
					// Find ingredients on the grid.
					grid.find('minecraft:diamond', 1).id +
					'/' +
					// Find ingredients on the grid.
					grid.find('minecraft:diamond', 2).isEmpty()
			)
			console.info(
				'all ' +
					grid.findAll().size() +
					'/' +
					grid.findAll().filter(x => x.isEmpty()).length +
					'/' +
					grid.findAll('minecraft:stick').size()
			)
			result.damageValue = 3
			return result
		})
		.id('kubejs:dynamic_hoe')
})
```

## What it does

On a 3 by 3 grid, `grid.findAll()` returned nine stacks including five empty slots. Passing `'minecraft:stick'` returned two sticks. With the same two diamonds present, `grid.find('minecraft:diamond', 1)` found the second and skipping two returned an empty stack. The 3×3 view kept the original menu and player. Reading slot 4 returned the center stick.
