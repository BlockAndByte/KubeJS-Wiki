---
title: "Return another item after crafting"
topic_id: core.recipes.replace-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.replace-ingredient.example1
---

Save this in `kubejs/server_scripts/replace-ingredient.js`. Restart Minecraft and open a world.

## Syntax

`event.shaped(output, pattern, key).replaceIngredient(filter, item).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:diamond_chestplate'` | Item or stack produced by the recipe. |
| `pattern` | `[ 'D D', 'DDD', 'DDD' ]` | Rows of the crafting grid, starting at the top. |
| `key` | `{ D: 'minecraft:diamond' }` | Maps each pattern letter to an ingredient. |
| `filter` | `0` | Limits which entries the call affects. |
| `item` | `'minecraft:emerald'` | Item or stack to use. |
| `id` | `'kubejs:diamond_chestplate'` | Sets the recipe identifier. |

`filter` is the grid index, starting at zero in the top left. `item` is the returned stack.

## Example

```javascript
// Change what stays in the crafting grid.
ServerEvents.recipes(event => {
	// Remove the original recipe to avoid a duplicate.
	event.remove({ id: 'minecraft:diamond_chestplate' })
	// Supply the vanilla output, the three rows and the ingredient key.
	event.shaped(
		'minecraft:diamond_chestplate',
		[
			'D D',
			'DDD',
			'DDD'
		],
		{
			D: 'minecraft:diamond'
		}
	)
		// Return an emerald in slot zero, the top left corner.
		.replaceIngredient(0, 'minecraft:emerald')
		.id('kubejs:diamond_chestplate')
})
```

## What it does

The output is a diamond chestplate. An emerald replaces the top left diamond. The other tested diamond slots were empty.

This changes what remains in the crafting grid. To change what the recipe accepts, [replace an input](replace-recipe-input.md).
