---
title: "Check several items for a match"
topic_id: core.server.ingredient-match-any
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-match-any.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/ingredient-match-any.js`

## Syntax

`m.containsAny(stone.item, oak.item)`

Pass candidate items separately or use the iterable overload with a Java list. A single match is sufficient.

## Example

```javascript
// Check several items for a match.
ServerEvents.loaded(event => {
	// Load the Java ingredient matcher.
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.IngredientMatch')
	// Allow oak and birch planks.
	const source = Ingredient.of(['minecraft:oak_planks', 'minecraft:birch_planks'])
	// Check several items for a match.
	const m = new Match(source, false)
	// Prepare a matching stack.
	const oak = Item.of('minecraft:oak_planks')
	// Prepare a stack outside the selection.
	const stone = Item.of('minecraft:stone')
	// Access air for the block test.
	const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	// Load a Java list for the iterable overload.
	const List = Java.loadClass('java.util.ArrayList')
	// Collect stone and oak items.
	const list = new List()
	list.add(stone.item)
	list.add(oak.item)
	console.info(
		'array ' +
			[m.allItemArray.length, m.allItems.size(), m.exact].join('/')
	)
	let ambiguous = false
	try {
		m.contains(oak)
	} catch (err) {
		ambiguous = String(err).includes('ambiguous')
	}
	console.info('ambiguous ' + ambiguous)
	console.info(
		'stacks ' +
			[
				m['contains(net.minecraft.world.item.ItemStack)'](oak),
				m['contains(net.minecraft.world.item.ItemStack)'](stone),
				m['contains(net.minecraft.world.level.ItemLike)'](oak.item),
				m['contains(net.minecraft.world.level.block.Block)'](Blocks.AIR)
			].join('/')
	)
	console.info(
		'ingredients ' +
			[
				m['contains(net.minecraft.world.item.crafting.Ingredient)'](
					Ingredient.of('#minecraft:planks')
				),
				m['contains(net.minecraft.world.item.crafting.Ingredient)'](
					Ingredient.of('#minecraft:logs')
				)
			].join('/')
	)
	console.info(
		'any ' +
			[
				// Check several items for a match.
				m.containsAny(stone.item, oak.item),
				m['containsAny(java.lang.Iterable)'](list),
				// Check several items for a match.
				m.containsAny(stone.item, Blocks.AIR)
			].join('/')
	)
})
```

## What it does

`match.containsAny(stone.item, oak.item)` succeeded because oak planks matched. Stone and air failed together. The explicit `containsAny(java.lang.Iterable)` overload also accepted a Java list containing the oak item.
