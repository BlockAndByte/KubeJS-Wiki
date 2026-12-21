---
title: "Return an ingredient only from a specific slot"
topic_id: core.recipes.slot-filter
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.slot-filter.example1
---

Save this in `kubejs/server_scripts/slot-filter.js`. Start the server.

## Syntax

`recipe.ingredientAction(filter, action)`

Match flint in slot zero and return it with the keep action.

`event.shapeless(output, ingredients)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:flint_and_steel'` | The item or stack produced by the recipe. |
| `ingredients` | `['minecraft:flint','minecraft:iron_ingot']` | The ingredients to consume. Their order in the grid does not matter. |

## Example

```javascript
// Handle crafting recipes.
ServerEvents.recipes(event=>{
	// Load the ingredient action that keeps one item.
	const Keep=Java.loadClass('dev.latvian.mods.kubejs.recipe.ingredientaction.KeepAction')
	// Remove the original recipe by ID.
	event.remove({id:'minecraft:flint_and_steel'})
	// Pass the flint and steel output and its two ingredients.
	event.shapeless('minecraft:flint_and_steel',['minecraft:flint','minecraft:iron_ingot'])
		// Match both the flint ID and slot zero, then apply the keep action.
		.ingredientAction({item:'minecraft:flint',index:0},new Keep())
		// Reuse the original recipe ID.
		.id('minecraft:flint_and_steel')
})
```

## What it does

This vanilla shapeless recipe works with the two ingredients in either order. It returns the flint only when the flint occupies slot zero, the top-left square of the tested crafting grid.
