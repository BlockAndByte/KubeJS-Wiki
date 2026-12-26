---
title: "Replace a crafting remainder"
topic_id: core.recipes.replace-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.replace-ingredient.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/replace-ingredient.js`

## Syntax

`event.shapeless(output, ingredients).replaceIngredient(filter, item).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:flint_and_steel'` | Item or stack produced by the recipe. |
| `ingredients` | `['minecraft:flint', 'minecraft:iron_ingot']` | Ingredients consumed by the recipe. |
| `filter` | `'minecraft:flint'` | Limits which entries the call affects. |
| `item` | `'minecraft:gravel'` | Item or stack to use. |
| `id` | `'kubejs:replace'` | Sets the recipe identifier. |

The first argument matches the ingredient and the second supplies its replacement. Inspect `kubejs:replace` specifically. This comparison script registers several recipes with identical inputs and leaves the vanilla recipes in place. The crafting grid alone cannot tell you which recipe was selected.

## Example

```javascript
// Replace a crafting remainder.
ServerEvents.recipes(event => {
	event
		// Pass the result and ingredient list.
		.shapeless('minecraft:flint_and_steel', ['minecraft:flint', 'minecraft:iron_ingot'])
		.keepIngredient('minecraft:flint')
		.id('kubejs:keep')
	event
		// Pass the result and ingredient list.
		.shapeless('minecraft:flint_and_steel', ['minecraft:flint', 'minecraft:iron_ingot'])
		// Replace a crafting remainder.
		.replaceIngredient('minecraft:flint', 'minecraft:gravel')
		.id('kubejs:replace')
	event
		// Pass the result and ingredient list.
		.shapeless('minecraft:honey_block', ['4x minecraft:honey_bottle'])
		.consumeIngredient('minecraft:honey_bottle')
		.id('kubejs:consume')
	function dispenser() {
		// Pass the result, pattern rows and ingredient key.
		return event.shaped('minecraft:dispenser', ['CCC', 'CBC', 'CRC'], {
			C: 'minecraft:cobblestone',
			B: 'minecraft:bow',
			R: 'minecraft:redstone'
		})
	}
	dispenser().damageIngredient('minecraft:bow').id('kubejs:one')
	// Replace a crafting remainder.
	dispenser().damageIngredient('minecraft:bow', 3).id('kubejs:three')
})
```

## What it does

Calling `.replaceIngredient('minecraft:flint', 'minecraft:gravel')` on the flint and steel recipe returned gravel for the flint slot. The first argument selects the consumed ingredient and the second sets the item left in its place.
