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

Taking flint and steel left the flint in the crafting grid. The original recipe is removed so it cannot compete with the replacement. In a 3×3 grid, the pickaxe recipe returned a stick to the checked handle slot. The shapeless planks recipe returned the birch log. Empty grids matched neither recipe. The staged copies also kept the stick and birch log while the player held the required stages. A keep action limited to slot 4 left that stick as the remainder. Slot 7 also contained a stick and returned no remainder.
