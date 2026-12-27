---
title: Modify a crafting result
topic_id: core.server.modify-a-crafting-result
kind: guide
folders:
  - server_scripts
examples:
  - core.server.modify-a-crafting-result.example
section: Server scripts
related:
  - core.server.keep-a-crafting-ingredient
  - core.server.merge-recipe-json
  - core.server.recipe-modifier-guide
  - core.server.return-an-item-from-crafting
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Attach `.modifyResult()` to the recipe and register a `ServerEvents.modifyRecipeResult` handler with the same callback ID. Use `event.exit(stack)` to supply the item stack.

## Syntax

`event.shapeless(output, ingredients).modifyResult(callbackId).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:mushroom_stew'` | Item or stack produced by the recipe. |
| `ingredients` | `[ 'minecraft:brown_mushroom', 'minecraft:red_mushroom', 'minecraft:bowl' ]` | Ingredients consumed by the recipe. |
| `callbackId` | `'minecraft:double_stew'` | Identifier of the callback that changes the crafting result. |
| `id` | `id` | Sets the recipe identifier. |

`ServerEvents.modifyRecipeResult(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:double_stew'` | Identifier shared with the recipe’s result callback. |
| `callback` | `event => { … }` | Runs when `ServerEvents.modifyRecipeResult` fires. |

`Item.of(value)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `value` | `'2x minecraft:mushroom_stew'` | Item ID or stack used to create the stack. |

`.modifyResult(callbackId)` links the recipe to its result handler. Match the callback ID in both places.

`event.exit(Item.of('2x minecraft:mushroom_stew'))` Returns two bowls of mushroom stew as the crafting result.

## Example

```javascript
// Handle ServerEvents.modifyRecipeResult with the callback below.
// ID, recipe callback.
ServerEvents.modifyRecipeResult('minecraft:double_stew', event => {
	// Exit using the values below.
	event.exit(Item.of('2x minecraft:mushroom_stew'))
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
	).modifyResult('minecraft:double_stew').id(id)
})
```

## Recipe preview

{% include recipes.html ids="double_mushroom_stew" %}

## What it does

The callback supplies the crafting result. A valid mushroom stew grid shows a result count of two. How you take the output affects where it goes.

| Action | Observed result |
| --- | --- |
| Pick up the result and place it in the inventory | Two stews occupied separate slots after closing the menu. |
| Shift-click the result | One stew entered the inventory and one dropped on the ground. |

Mushroom stew has a stack limit of one. For a stackable result, change the callback to `event.exit(Item.of('2x minecraft:bread'))`. Both methods put two bread in the inventory.

Use this script on its own. The other mushroom stew examples also replace the same recipe ID.

## Modifiers

Replace the indicated ending in the original example. Try one row at a time. Each variant registered in game.

| Change | Original ending | Replacement |
| --- | --- | --- |
| Return the bowl with the custom result | `.id(id)` | `.group('stews').keepIngredient('minecraft:bowl').id(id)` |

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Choose a modifier below for its full script. Chain it after the recipe call, as in `.id(id)`.

{% include modifiers.md type="shapeless" %}
