---
title: "Accept either ingredient"
topic_id: core.server.ingredient-helper-or
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-helper-or.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/ingredient-helper-or.js`

## Syntax

`IngredientHelper.or([food, wood])`

Supply a list of alternatives. The first two `combine` values check an oak log and an apple.

## Example

```javascript
// Accept either ingredient.
ServerEvents.loaded(event => {
	// Use the Forge ingredient helpers.
	const h = IngredientHelper
	// Prepare a log for the tag check.
	const log = Item.of('minecraft:oak_log')
	// Prepare a stick outside the tag.
	const stick = Item.of('minecraft:stick')
	// Match an apple.
	const food = Ingredient.of('minecraft:apple')
	// Select the logs tag.
	const wood = h.tag('minecraft:logs')
	// Allow apples or logs.
	const both = h.or([food, wood])
	// Accept either ingredient.
	const cut = h.subtract(both, food)
	// Select IDs beginning with oak_.
	const pattern = h.regex(/^minecraft:oak_/)
	// Require both the oak prefix and the logs tag.
	const match = h.and([pattern, wood])
	// The first argument identifies the item. The second supplies its NBT.
	const plain = Item.of('minecraft:stick', { test: 1 })
	// The first argument identifies the item. The second supplies its NBT.
	const extra = Item.of('minecraft:stick', { test: 1, extra: 1 })
	// Attach the NBT string to the specified item.
	const parsed = Item.of('minecraft:stick', '{test:1}')
	// Attach the NBT string to the specified item.
	const expanded = Item.of('minecraft:stick', '{test:1,extra:2}')
	// Allow extra NBT on the parsed sample.
	const partial = h.weakNBT(parsed)
	console.info(
		'types ' +
			[
				plain.nbt.getClass().getSimpleName(),
				plain.getShareTag().getClass().getSimpleName(),
				plain.nbt.copy().getClass().getSimpleName(),
				parsed.nbt.getClass().getSimpleName(),
				partial.test(parsed),
				partial.test(expanded)
			].join('/')
	)
	// Require an exact NBT match.
	const strict = h.strongNBT(plain)
	// Compare only the required NBT.
	const weak = h.weakNBT(plain)
	// The first argument identifies the item. The second supplies its NBT.
	const text = h.weakNBT(Item.of('minecraft:stick', { key: 'one' }))
	// The first argument identifies the item. The second supplies its NBT.
	const more = Item.of('minecraft:stick', { key: 'one', extra: 'two' })
	// Pass the logs parent and a stick predicate to the Java overload.
	const custom = h[
		// Accept either ingredient.
		'custom(net.minecraft.world.item.crafting.Ingredient,java.util.function.Predicate)'
	](wood, s => s.id === 'minecraft:stick')
	console.info(
		'filters ' +
			[
				h.isWildcard(h.wildcard()),
				h.isWildcard(wood),
				wood.test(log),
				h.mod('minecraft').test(stick),
				// Accept either ingredient.
				h.stack(wood, 2).count
			].join('/')
	)
	console.info(
		'combine ' +
			[
				both.test(log),
				both.test(Item.of('minecraft:apple')),
				cut.test(log),
				cut.test(Item.of('minecraft:apple')),
				match.test(log),
				match.test(Item.of('minecraft:birch_log')),
				match.test(Item.of('minecraft:oak_planks'))
			].join('/')
	)
	console.info(
		'nbt ' +
			[
				strict.test(plain),
				strict.test(extra),
				weak.test(plain),
				weak.test(extra),
				weak.test(stick),
				text.test(more),
				String(plain.nbt),
				String(extra.nbt)
			].join('/')
	)
	console.info(
		'predicate ' + [custom.test(stick), custom.test(log)].join('/')
	)
})
```

## What it does

Passing an apple ingredient and a logs ingredient in an array to `IngredientHelper.or()` matched both an apple and an oak log. An oak log or iron ingot filter accepted each of those stacks and rejected a birch log.
