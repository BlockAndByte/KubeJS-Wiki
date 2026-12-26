---
title: "Damage a tool during crafting"
topic_id: core.recipes.damage-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.damage-ingredient.example1
---

Save this in `kubejs/server_scripts/damage-ingredient.js`. Restart Minecraft and open a world.

## Syntax

`event.shaped(output, pattern, key).damageIngredient(filter, damage).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:dispenser'` | Item or stack produced by the recipe. |
| `pattern` | `[ 'CCC', 'CBC', 'CRC' ]` | Rows of the crafting grid, starting at the top. |
| `key` | `{ C: 'minecraft:cobblestone', B: 'minecraft:bow', R: 'minecraft:redstone' }` | Maps each pattern letter to an ingredient. |
| `filter` | `'minecraft:bow'` | Limits which entries the call affects. |
| `damage` | `4` | Durability lost by the ingredient each time it is used. |
| `id` | `'kubejs:dispenser'` | Sets the recipe identifier. |

`filter` selects the bow. `damage` is the durability cost. Omitting the amount costs one point.

## Example

```javascript
// Change what stays in the crafting grid.
ServerEvents.recipes(event => {
	// Remove the original recipe to avoid a duplicate.
	event.remove({ id: 'minecraft:dispenser' })
	// Supply the vanilla output, the three rows and the ingredient key.
	event.shaped(
		'minecraft:dispenser',
		[
			'CCC',
			'CBC',
			'CRC'
		],
		{
			C: 'minecraft:cobblestone',
			B: 'minecraft:bow',
			R: 'minecraft:redstone'
		}
	)
		// Return the bow with four points of damage.
		.damageIngredient('minecraft:bow', 4)
		.id('kubejs:dispenser')
})
```

## What it does

Crafting a dispenser returns the bow with four points of damage. The cobblestone and redstone are consumed.
