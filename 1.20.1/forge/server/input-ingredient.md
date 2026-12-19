---
title: "Read the ingredient inside an input"
topic_id: core.server.input-ingredient
kind: guide
folders:
  - server_scripts
examples:
  - core.server.input-ingredient.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/input-ingredient.js`

```javascript
// Read the ingredient inside an input.
ServerEvents.loaded(event => {
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.IngredientMatch')
	const wood = Ingredient.of('#minecraft:planks')
	// Read the ingredient inside an input.
	const pair = InputItem.of(wood, 3)
	// Read the ingredient inside an input.
	const match = new Match(wood, true)
	const oak = Item.of('minecraft:oak_planks')
	console.info(
		'CORE1201 ingredient ' +
			[
				pair.ingredient === wood,
				match.ingredient === wood,
				pair.ingredient.test(oak),
				match.ingredient.test(Item.of('minecraft:stone')),
				// Read the ingredient inside an input.
				InputItem.of(wood, 0) === InputItem.EMPTY
			].join('/') +
			' END'
	)
	const axes = [
		RotationAxis.XN,
		RotationAxis.XP,
		RotationAxis.YN,
		RotationAxis.YP,
		RotationAxis.ZN,
		RotationAxis.ZP
	]
	console.info(
		'CORE1201 axes ' +
			axes.map(a => [a.vec.x(), a.vec.y(), a.vec.z()].join(',')).join('/') +
			' END'
	)
})
```

## What it does

`InputItem.of(wood, 3).ingredient` kept the original planks ingredient. It accepted oak planks. The same ingredient inside an `IngredientMatch` rejected stone. With count zero the input factory returned `InputItem.EMPTY`.
