---
title: "Identify a wildcard ingredient"
topic_id: core.server.ingredient-wildcard-test
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-wildcard-test.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/ingredient-wildcard-test.js`

## Syntax

`IngredientHelper.isWildcard(ingredient)`

Compare the first two values in `filters` for the wildcard and the logs tag.

## Example

```javascript
// Identify a wildcard ingredient.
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
	// Identify a wildcard ingredient.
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
		// Identify a wildcard ingredient.
		'custom(net.minecraft.world.item.crafting.Ingredient,java.util.function.Predicate)'
	](wood, s => s.id === 'minecraft:stick')
	console.info(
		'filters ' +
			[
				h.isWildcard(h.wildcard()),
				h.isWildcard(wood),
				wood.test(log),
				h.mod('minecraft').test(stick),
				// Identify a wildcard ingredient.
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

`IngredientHelper.isWildcard()` returned true for the result of `IngredientHelper.wildcard()` and false for the logs tag. The wildcard accepted oak logs, birch logs and an iron ingot. The logs tag did not count as a wildcard. A stick ingredient returned itself from `asIngredient()`. It matched the stick item and rejected the apple. Only the all-items ingredient reported a wildcard. Forge already had the KubeJS wildcard, custom, custom predicate, mod, regex and creative tab serializers at server startup. They do not need to be registered again.
