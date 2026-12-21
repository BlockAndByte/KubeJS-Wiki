---
title: "Consume a crafting container"
topic_id: core.recipes.consume-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.consume-ingredient.example1
---

Save this in `kubejs/server_scripts/consume-ingredient.js`. Restart Minecraft and open a world.

## Syntax

`recipe.consumeIngredient(filter)`

`filter` selects all three milk buckets by item ID.

## Example

```javascript
// Change what stays in the crafting grid.
ServerEvents.recipes(event => {
	// Remove the original recipe to avoid a duplicate.
	event.remove({ id: 'minecraft:cake' })
	// Supply the vanilla output, the three rows and the ingredient key.
	event.shaped(
		'minecraft:cake',
		[
			'MMM',
			'SES',
			'WWW'
		],
		{
			M: 'minecraft:milk_bucket',
			S: 'minecraft:sugar',
			E: 'minecraft:egg',
			W: 'minecraft:wheat'
		}
	)
		// Consume the milk buckets without returning empty buckets.
		.consumeIngredient('minecraft:milk_bucket')
		.id('kubejs:cake')
})
```

## What it does

The recipe still makes a cake. The three slots that held milk buckets are empty after crafting.
