---
title: "Return an ingredient after crafting"
topic_id: core.server.return-first-diamond
kind: guide
folders:
  - server_scripts
examples:
  - core.server.return-first-diamond.example1
---

Save this in `kubejs/server_scripts/return-first-diamond.js`. Restart Minecraft and open a world.

## Syntax

`event.shaped(output, pattern, key).id(id).customIngredientAction(slot, action)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_pickaxe'` | Item or stack produced by the recipe. |
| `pattern` | `[ 'DDD', ' S ', ' S ' ]` | Rows of the crafting grid, starting at the top. |
| `key` | `{ D: 'minecraft:diamond', S: 'minecraft:stick' }` | Maps each pattern letter to an ingredient. |
| `id` | `'kubejs:diamond_pickaxe'` | Sets the recipe identifier. |
| `slot` | `0` | The top-left slot of this three-by-three recipe. Slots start at zero and run across each row. |
| `action` | `'return_diamond'` | The name shared with the first argument of `ServerEvents.modifyRecipeIngredient`. Its second argument is the handler. |

## Example

```javascript
// Replace the vanilla pickaxe recipe.
ServerEvents.recipes(event => {
	// Remove the original recipe so only one matches this pattern.
	event.remove({ id: 'minecraft:diamond_pickaxe' })
	// Set the result, the three crafting rows and the ingredient for each letter.
	event.shaped(
		'minecraft:diamond_pickaxe',
		[
			'DDD',
			' S ',
			' S '
		],
		{ D: 'minecraft:diamond', S: 'minecraft:stick' }
	)
		.id('kubejs:diamond_pickaxe')
		// Apply the named action to slot 0, the top-left diamond.
		.customIngredientAction(0, 'return_diamond')
})

// Match the action name and run the callback for that ingredient.
ServerEvents.modifyRecipeIngredient('return_diamond', event => {
	// Keep the original ingredient in its slot.
	event.exit()
})
```

## What it does

The diamond pickaxe still requires three diamonds and two sticks. The top-left diamond stays in the grid, so each pickaxe costs two diamonds and two sticks.

## Issues

> On build 381, an empty ingredient handler threw a `NullPointerException` when KubeJS tried to copy the missing stack. Call `event.exit()` to return the original ingredient. Passing an item stack to `event.exit(stack)` returns that stack instead.
