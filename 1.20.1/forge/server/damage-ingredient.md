---
title: "Damage a returned tool"
topic_id: core.recipes.damage-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.damage-ingredient.example1
---

Save this in `kubejs/server_scripts/damage-ingredient.js`. Start the server.

```javascript
// Replace the dispenser recipe.
ServerEvents.recipes(event => {
	// Remove the original recipe by ID.
	event.remove({ id: 'minecraft:dispenser' })
	// Give the dispenser output, three grid rows and ingredient key.
	event.shaped('minecraft:dispenser', [
		'CCC',
		'CBC',
		'CRC'
	], { C: 'minecraft:cobblestone', B: 'minecraft:bow', R: 'minecraft:redstone' })
		// Select the bow and specify how much durability it loses.
		.damageIngredient('minecraft:bow', 3).id('kubejs:dispenser')
})
```

## What it does

Taking the dispenser left a bow with three points of damage in the center slot. Calling `damageIngredient` with only the bow filter applied one point in the separate remainder check.
