---
title: Customize a crafting remainder
topic_id: core.server.customize-a-crafting-remainder
kind: guide
folders:
  - server_scripts
examples:
  - core.server.customize-a-crafting-remainder.example
section: Server scripts
related:
  - core.server.change-recipe-ingredients
  - core.server.consume-a-crafting-ingredient
  - core.server.damage-a-crafting-ingredient
  - core.server.disable-recipe-mirroring
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Attach `.customIngredientAction()` to the recipe and register a `ServerEvents.modifyRecipeIngredient` handler with the same callback ID. Use `event.exit(stack)` to supply the item stack.

## Syntax

`event.shapeless(output, ingredients).customIngredientAction(ingredient, callbackId).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:mushroom_stew'` | Item or stack produced by the recipe. |
| `ingredients` | `[ 'minecraft:brown_mushroom', 'minecraft:red_mushroom', 'minecraft:bowl' ]` | Ingredients consumed by the recipe. |
| `ingredient` | `'minecraft:bowl'` | Selects the ingredient handled by the custom action. |
| `callbackId` | `'minecraft:return_bowl'` | Identifier shared with the registered ingredient handler. |
| `id` | `id` | Sets the recipe identifier. |

`ServerEvents.modifyRecipeIngredient(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:return_bowl'` | Name shared with the recipe’s ingredient action. |
| `callback` | `event => { … }` | Runs when `ServerEvents.modifyRecipeIngredient` fires. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'minecraft:bowl'` | Item ID or stack used to create the stack. |

`.customIngredientAction(ingredient, callbackId)` selects the slot ingredient and names the callback that supplies its remainder.

`event.exit(Item.of('minecraft:bowl'))` Returns a bowl as the crafting remainder.

## Example

```javascript
// Handle ServerEvents.modifyRecipeIngredient with the callback below.
// ID, recipe callback.
ServerEvents.modifyRecipeIngredient('minecraft:return_bowl', event => {
	// Exit using the values below.
	event.exit(Item.of('minecraft:bowl'))
})

// Run this handler when the server loads or reloads recipes.
ServerEvents.recipes(event => {
	// Store the identifier for reuse below.
	const id = 'minecraft:mushroom_stew'
	// Remove the entries matching this filter.
	event.remove({ id })
	// Add a shapeless recipe using the output and ingredients below.
	// Result, ingredients in any order.
	event.shapeless(
		'minecraft:mushroom_stew',
		[
			'minecraft:brown_mushroom',
			'minecraft:red_mushroom',
			'minecraft:bowl'
		]
	// Filter, action ID.
	).customIngredientAction('minecraft:bowl', 'minecraft:return_bowl').id(id)
})
```

## Recipe preview

{% include recipes.html ids="mushroom_stew" %}

## What it does

The callback supplies the remainder for the bowl slot. The mushrooms are consumed, the bowl is returned, and the crafted result is one mushroom stew.

Use this script on its own. The other mushroom stew examples also replace the same recipe ID.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Soup group and category | `.id(id)` | `.group('soups').category('misc').id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shapeless" %}
