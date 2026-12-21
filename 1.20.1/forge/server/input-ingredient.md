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

`kubejs/server_scripts/input-ingredient.js`

## Syntax

`pair.ingredient`

Read the underlying planks filter from the counted input. Compare it with the original ingredient and test oak planks.

## Example

```javascript
// Read the ingredient inside an input.
ServerEvents.loaded(event => {
	// Load the comparison matcher.
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.IngredientMatch')
	// Select the planks tag.
	const wood = Ingredient.of('#minecraft:planks')
	// Read the ingredient inside an input.
	const pair = InputItem.of(wood, 3)
	// Read the ingredient inside an input.
	const match = new Match(wood, true)
	// Prepare an oak plank stack.
	const oak = Item.of('minecraft:oak_planks')
	console.info(
		'ingredient ' +
			[
				pair.ingredient === wood,
				match.ingredient === wood,
				pair.ingredient.test(oak),
				match.ingredient.test(Item.of('minecraft:stone')),
				// Read the ingredient inside an input.
				InputItem.of(wood, 0) === InputItem.EMPTY
			].join('/')
	)
	// Collect the six rotation axes for a separate check.
	const axes = [
		RotationAxis.XN,
		RotationAxis.XP,
		RotationAxis.YN,
		RotationAxis.YP,
		RotationAxis.ZN,
		RotationAxis.ZP
	]
	console.info(
		'axes ' +
			axes.map(a => [a.vec.x(), a.vec.y(), a.vec.z()].join(',')).join('/')
	)
})
```

## What it does

`InputItem.of(wood, 3).ingredient` kept the original planks ingredient. It accepted oak planks. The same ingredient inside an `IngredientMatch` rejected stone. With count zero the input factory returned `InputItem.EMPTY`. For an item, use `stack.item.asIngredient()`. The Java method name reported by ProbeJS, `kjs$asIngredient()`, worked on an `InputItem` but failed on the item itself. Both working forms accepted a stick and rejected an apple. Calling `toJson()` or `toJson(true)` on an `InputItem` kept the count and the nested ingredient. With `toJson(false)`, one stick became a plain item ingredient. Two sticks kept their count and nested ingredient. On a tagged output, `weakNBT()` accepted extra data and `strongNBT()` rejected it. Both rejected an untagged stick. `ignoreNBT()` accepted the untagged stick. The weak input kept the output count of four. A counted input made with three sticks kept a count of three. Its ingredient accepted a tagged stick and rejected an iron ingot.
