---
title: "Match one item regardless of stack count"
topic_id: core.server.single-item-match
kind: guide
folders:
  - server_scripts
examples:
  - core.server.single-item-match.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/single-item-match.js`

```javascript
// Match one item regardless of stack count.
ServerEvents.loaded(event => {
	const Single = Java.loadClass('dev.latvian.mods.kubejs.recipe.SingleItemMatch')
	const apple = Item.of('minecraft:apple')
	// Pass the item, count and NBT.
	const tagged = Item.of('minecraft:apple', 3, { label: 'orchard' })
	const stick = Item.of('minecraft:stick')
	const m = new Single(apple)
	const hasStack = x => m['contains(net.minecraft.world.item.ItemStack)'](x)
	const hasItem = x => m['contains(net.minecraft.world.level.ItemLike)'](x)
	const accepts = x => m['contains(net.minecraft.world.item.crafting.Ingredient)'](x)
	console.info(
		'CORE1201 stack ' +
			[
				hasStack(tagged),
				hasStack(stick),
				tagged.count,
				tagged.nbt.getString('label')
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 item ' +
			[hasItem(apple.item), hasItem(stick.item), m.stack().id].join('/') +
			' END'
	)
	console.info(
		'CORE1201 ingredient ' +
			[
				accepts(Ingredient.of(['minecraft:apple', 'minecraft:melon_slice'])),
				accepts(Ingredient.of('minecraft:stick'))
			].join('/') +
			' END'
	)
})
```

## What it does

The Java `SingleItemMatch` for an apple accepted three apples carrying extra NBT and rejected a stick. Its item overload gave the same result. An ingredient containing apple or melon slice matched, while a stick ingredient failed.
