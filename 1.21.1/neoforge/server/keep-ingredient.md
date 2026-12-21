---
title: "Keep a crafting ingredient"
topic_id: core.recipes.keep-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.keep-ingredient.example1
---

Save this in `kubejs/server_scripts/keep-ingredient.js`. Restart Minecraft and open a world.

## Syntax

`recipe.keepIngredient(filter)`

`filter` selects which ingredient to return. Here `'minecraft:diamond'` matches all three diamonds.

## Example

```javascript
// Change what stays in the crafting grid.
ServerEvents.recipes(event => {
	// Remove the original recipe to avoid a duplicate.
	event.remove({ id: 'minecraft:diamond_pickaxe' })
	// Supply the vanilla output, the three rows and the ingredient key.
	event.shaped(
		'minecraft:diamond_pickaxe',
		[
			'DDD',
			' S ',
			' S '
		],
		{
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		}
	)
		// Return the diamonds after crafting.
		.keepIngredient('minecraft:diamond')
		.id('kubejs:diamond_pickaxe')
})
```

## What it does

The pickaxe recipe uses the usual pattern. All three diamonds stay in the grid and both sticks are consumed.

## Issues

> Calling `keepIngredient` directly on the existing vanilla diamond pickaxe recipe left the tested diamond slots empty on build 381. The example removes that recipe and registers the same pattern through `event.shaped`.
