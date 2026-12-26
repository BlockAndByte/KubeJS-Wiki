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

`event.shaped(output, pattern, key).consumeIngredient(filter).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:cake'` | Item or stack produced by the recipe. |
| `pattern` | `[ 'MMM', 'SES', 'WWW' ]` | Rows of the crafting grid, starting at the top. |
| `key` | `{ M: 'minecraft:milk_bucket', S: 'minecraft:sugar', E: 'minecraft:egg', W: 'minecraft:wheat' }` | Maps each pattern letter to an ingredient. |
| `filter` | `'minecraft:milk_bucket'` | Limits which entries the call affects. |
| `id` | `'kubejs:cake'` | Sets the recipe identifier. |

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
