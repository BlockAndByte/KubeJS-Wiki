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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ingredient-match-stack.js`

```javascript
// Check a stack against an ingredient match.
ServerEvents.loaded(event => {
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.IngredientMatch')
	const source = Ingredient.of(['minecraft:oak_planks', 'minecraft:birch_planks'])
	// Check a stack against an ingredient match.
	const m = new Match(source, false)
	const oak = Item.of('minecraft:oak_planks')
	const stone = Item.of('minecraft:stone')
	const Blocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
	const List = Java.loadClass('java.util.ArrayList')
	const list = new List()
	list.add(stone.item)
	list.add(oak.item)
	console.info(
		'CORE1201 array ' +
			[m.allItemArray.length, m.allItems.size(), m.exact].join('/') +
			' END'
	)
	let ambiguous = false
	try {
		m.contains(oak)
	} catch (err) {
		ambiguous = String(err).includes('ambiguous')
	}
	console.info('CORE1201 ambiguous ' + ambiguous + ' END')
	console.info(
		'CORE1201 stacks ' +
			[
				m['contains(net.minecraft.world.item.ItemStack)'](oak),
				m['contains(net.minecraft.world.item.ItemStack)'](stone),
				m['contains(net.minecraft.world.level.ItemLike)'](oak.item),
				m['contains(net.minecraft.world.level.block.Block)'](Blocks.AIR)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 ingredients ' +
			[
				m['contains(net.minecraft.world.item.crafting.Ingredient)'](
					Ingredient.of('#minecraft:planks')
				),
				m['contains(net.minecraft.world.item.crafting.Ingredient)'](
					Ingredient.of('#minecraft:logs')
				)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 any ' +
			[
				// Check a stack against an ingredient match.
				m.containsAny(stone.item, oak.item),
				m['containsAny(java.lang.Iterable)'](list),
				// Check a stack against an ingredient match.
				m.containsAny(stone.item, Blocks.AIR)
			].join('/') +
			' END'
	)
})
```

## What it does

For a Java `IngredientMatch` containing oak and birch planks, `match['contains(net.minecraft.world.item.ItemStack)'](stack)` accepted oak planks and rejected stone. The ingredient overload matched the planks tag and rejected the logs tag.

## Issues

`match.contains(stack)` raised an ambiguous method error. Specify the parameter type when using this Java helper.
