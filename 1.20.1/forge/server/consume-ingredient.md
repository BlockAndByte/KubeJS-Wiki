---
title: "Consume a container"
topic_id: core.recipes.consume-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.consume-ingredient.example1
---

Save this in `kubejs/server_scripts/consume-ingredient.js`. Start the server.

```javascript
// Replace the honey block recipe.
ServerEvents.recipes(event => {
	// Remove the vanilla recipe ID.
	event.remove({ id: 'minecraft:honey_block' })
	// Give the result, the square pattern and the honey bottle key.
	event.shaped('minecraft:honey_block', [
		'HH',
		'HH'
	], { H: 'minecraft:honey_bottle' }).consumeIngredient('minecraft:honey_bottle').id('kubejs:honey_block')
})
```

## What it does

Arrange four honey bottles in a square. Taking the honey block left the checked bottle slot empty. The recipe suppresses the glass bottle remainder.
