---
title: "Read a rotation axis vector"
topic_id: core.server.rotation-vector
kind: guide
folders:
  - server_scripts
examples:
  - core.server.rotation-vector.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/rotation-vector.js`

```javascript
// Read a rotation axis vector.
ServerEvents.loaded(event => {
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.IngredientMatch')
	const wood = Ingredient.of('#minecraft:planks')
	// Read a rotation axis vector.
	const pair = InputItem.of(wood, 3)
	// Read a rotation axis vector.
	const match = new Match(wood, true)
	const oak = Item.of('minecraft:oak_planks')
	console.info(
		'CORE1201 ingredient ' +
			[
				pair.ingredient === wood,
				match.ingredient === wood,
				pair.ingredient.test(oak),
				match.ingredient.test(Item.of('minecraft:stone')),
				// Read a rotation axis vector.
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

Read `axis.vec` to get a unit vector. For example, `RotationAxis.XN.vec` gave (−1, 0, 0) and `RotationAxis.ZP.vec` gave (0, 0, 1). All six axes placed the signed unit on the corresponding coordinate.
