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

**Folder** [`kubejs/server_scripts/`](index.md)

Attach `.modifyResult()` to the recipe and register a `ServerEvents.modifyRecipeResult` handler with the same callback ID. Use `event.exit(stack)` to supply the item stack.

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

The callback supplies the crafting result. A valid mushroom stew grid produces two bowls of stew.

Use this script on its own. The other mushroom stew examples also replace the same recipe ID.

## Modifiers

[Compare modifiers by recipe type](recipe-modifier-guide.md)

Append a method to the recipe call, for example `.id(id)`. Select a method below for a complete script.

{% include modifiers.md type="shapeless" %}
