---
title: Convert a loot filter to an item predicate
topic_id: addon.lootjs.lootjs-food-predicate
kind: guide
addon_id: lootjs
folders:
  - server_scripts
examples:
  - addon.lootjs.lootjs-food-predicate.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use a LootJS edible filter where a Minecraft item predicate is needed.

## Syntax

Cast `ItemFilter.EDIBLE` to the item predicate class. Call `food['test(net.minecraft.world.item.ItemInstance)'](stack)` to choose the working overload.

## Example

```javascript
// Compare an apple and a stick when LootJS loads modifiers.
LootJS.modifiers(event => {
	// Convert the edible filter to a Minecraft item predicate.
	const Predicate = Java.loadClass('net.minecraft.advancements.criterion.ItemPredicate')
	// Class, value.
	const food = Java.cast(Predicate, ItemFilter.EDIBLE)

	// Select the overload that accepts Minecraft item instances.
	const matches = stack => food['test(net.minecraft.world.item.ItemInstance)'](stack)
	console.info('Food check ' + matches(Item.of('minecraft:apple')) + '/' + matches(Item.of('minecraft:stick')))
})
```

## What it does

The server log shows `true/false`. The predicate accepts the apple and rejects the stick.

## Issues

> On this build, calling `food.test(stack)` directly raised `AbstractMethodError` for the ItemStack overload. Use the explicit ItemInstance selector shown above.
