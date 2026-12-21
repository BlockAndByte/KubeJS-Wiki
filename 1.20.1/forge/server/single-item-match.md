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

`kubejs/server_scripts/single-item-match.js`

## Syntax

`new Single(apple)`

Build a matcher from the apple and choose the overload for a stack, item or ingredient.

## Example

```javascript
// Match one item regardless of stack count.
ServerEvents.loaded(event => {
	// Load the single-item matcher.
	const Single = Java.loadClass('dev.latvian.mods.kubejs.recipe.SingleItemMatch')
	// Prepare a plain apple.
	const apple = Item.of('minecraft:apple')
	// Pass the item, count and NBT.
	const tagged = Item.of('minecraft:apple', 3, { label: 'orchard' })
	// Use a different item for comparison.
	const stick = Item.of('minecraft:stick')
	// Match the apple item.
	const m = new Single(apple)
	// Select the stack overload.
	const hasStack = x => m['contains(net.minecraft.world.item.ItemStack)'](x)
	// Select the item overload.
	const hasItem = x => m['contains(net.minecraft.world.level.ItemLike)'](x)
	// Select the ingredient overload.
	const accepts = x => m['contains(net.minecraft.world.item.crafting.Ingredient)'](x)
	console.info(
		'stack ' +
			[
				hasStack(tagged),
				hasStack(stick),
				tagged.count,
				tagged.nbt.getString('label')
			].join('/')
	)
	console.info(
		'item ' +
			[hasItem(apple.item), hasItem(stick.item), m.stack().id].join('/')
	)
	console.info(
		'ingredient ' +
			[
				accepts(Ingredient.of(['minecraft:apple', 'minecraft:melon_slice'])),
				accepts(Ingredient.of('minecraft:stick'))
			].join('/')
	)
})
```

## What it does

The Java `SingleItemMatch` for an apple accepted three apples carrying extra NBT and rejected a stick. Its item overload gave the same result. An ingredient containing apple or melon slice matched, while a stick ingredient failed.
