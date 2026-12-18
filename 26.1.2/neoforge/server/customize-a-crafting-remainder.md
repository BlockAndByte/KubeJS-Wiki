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

**Folder** [`kubejs/server_scripts/`](index.md)

Attach `.customIngredientAction()` to the recipe and register a `ServerEvents.modifyRecipeIngredient` handler with the same callback ID. Use `event.exit(stack)` to supply the item stack.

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

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
