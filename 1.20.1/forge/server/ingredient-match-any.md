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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ingredient-match-any.js`

```javascript
// Check several items for a match.
ServerEvents.loaded(event => {
	const Match = Java.loadClass('dev.latvian.mods.kubejs.recipe.IngredientMatch')
	const source = Ingredient.of(['minecraft:oak_planks', 'minecraft:birch_planks'])
	// Check several items for a match.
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
				// Check several items for a match.
				m.containsAny(stone.item, oak.item),
				m['containsAny(java.lang.Iterable)'](list),
				// Check several items for a match.
				m.containsAny(stone.item, Blocks.AIR)
			].join('/') +
			' END'
	)
})
```

## What it does

`match.containsAny(stone.item, oak.item)` succeeded because oak planks matched. Stone and air failed together. The explicit `containsAny(java.lang.Iterable)` overload also accepted a Java list containing the oak item.
