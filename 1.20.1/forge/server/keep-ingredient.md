---
title: "Keep an ingredient"
topic_id: core.recipes.keep-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.keep-ingredient.example1
---

Save this in `kubejs/server_scripts/keep-ingredient.js`. Start the server.

## Syntax

`event.shapeless(output, ingredients).keepIngredient(filter).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `output` | `'minecraft:flint_and_steel'` | The item or stack produced by the recipe. |
| `ingredients` | `['minecraft:iron_ingot', 'minecraft:flint']` | The ingredients to consume. Their order in the grid does not matter. |
| `filter` | `'minecraft:flint'` | Limits which entries the call affects. |
| `id` | `'kubejs:flint_and_steel'` | Sets the recipe identifier. |

Match flint by item ID to return it to the grid.

`.keepIngredient('minecraft:flint')` — Keeps the selected ingredient after crafting.

## Example

```javascript
// Replace the flint and steel recipe.
ServerEvents.recipes(event => {
	// Remove the vanilla recipe ID.
	event.remove({ id: 'minecraft:flint_and_steel' })
	// Provide the result and its two unordered ingredients.
	event.shapeless('minecraft:flint_and_steel', ['minecraft:iron_ingot', 'minecraft:flint'])
		.keepIngredient('minecraft:flint').id('kubejs:flint_and_steel')
})
```

## What it does

Taking flint and steel left the flint in the grid. Removing the original recipe prevents it from competing with the replacement.
