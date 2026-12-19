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

Taking flint and steel left the flint in the crafting grid. The original recipe is removed so it cannot compete with the replacement.
