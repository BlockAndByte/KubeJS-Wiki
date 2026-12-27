---
title: "Damage a returned tool"
topic_id: core.recipes.damage-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.damage-ingredient.example1
---

Save this in `kubejs/server_scripts/damage-ingredient.js`. Start the server.

## Syntax

`event.shaped(output, pattern, key).damageIngredient(filter, damage).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:dispenser'` | The item or stack produced by the recipe. |
| `pattern` | `[ 'CCC', 'CBC', 'CRC' ]` | Rows from top to bottom. Each space leaves a slot empty. |
| `key` | `{ C: 'minecraft:cobblestone', B: 'minecraft:bow', R: 'minecraft:redstone' }` | Maps each letter in the pattern to an ingredient. |
| `filter` | `'minecraft:bow'` | Limits which entries the call affects. |
| `damage` | `3` | Durability lost by the ingredient each time it is used. |
| `id` | `'kubejs:dispenser'` | Sets the recipe identifier. |

Select the bow first and supply the durability cost second.

## Example

```javascript
// Replace the dispenser recipe.
ServerEvents.recipes(event => {
	// Remove the original recipe by ID.
	event.remove({ id: 'minecraft:dispenser' })
	// Give the dispenser output, three grid rows and ingredient key.
	event.shaped('minecraft:dispenser', [
		'CCC',
		'CBC',
		'CRC'
	], { C: 'minecraft:cobblestone', B: 'minecraft:bow', R: 'minecraft:redstone' })
		// Select the bow and specify how much durability it loses.
		.damageIngredient('minecraft:bow', 3).id('kubejs:dispenser')
})
```

## What it does

Taking the dispenser left a bow with three points of damage in the center slot. Calling `damageIngredient` with only the bow filter applied one point in the separate remainder check.

## Related tasks

- [Define the original pattern](add-shaped.md)
- [Load a recipe from JSON](custom-json.md)
