---
title: "Check a stack against an ingredient match"
topic_id: core.server.ingredient-match-stack
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-match-stack.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/ingredient-match-stack.js`

## Syntax

`m['contains(net.minecraft.world.item.ItemStack)'](oak)`

Select the stack overload explicitly. The first two `stacks` values compare oak planks and stone.

## Example

```javascript
// Check a stack against an ingredient match.
ServerEvents.loaded(event => {
	// Load the Java ingredient matcher.
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.IngredientMatch')
	// Allow oak and birch planks.
	const source = Ingredient.of(['minecraft:oak_planks', 'minecraft:birch_planks'])
	// Check a stack against an ingredient match.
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
				// Check a stack against an ingredient match.
				m.containsAny(stone.item, oak.item),
				m['containsAny(java.lang.Iterable)'](list),
				// Check a stack against an ingredient match.
				m.containsAny(stone.item, Blocks.AIR)
			].join('/')
	)
})
```

## What it does

For a Java `IngredientMatch` containing oak and birch planks, `match['contains(net.minecraft.world.item.ItemStack)'](stack)` accepted oak planks and rejected stone. The ingredient overload matched the planks tag and rejected the logs tag.

## Issues

> `match.contains(stack)` raised an ambiguous method error. Specify the parameter type when using this Java helper.
