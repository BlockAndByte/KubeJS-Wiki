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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ingredient-wildcard-test.js`

```javascript
// Identify a wildcard ingredient.
ServerEvents.loaded(event => {
	const h = IngredientHelper
	const log = Item.of('minecraft:oak_log')
	const stick = Item.of('minecraft:stick')
	const food = Ingredient.of('minecraft:apple')
	const wood = h.tag('minecraft:logs')
	const both = h.or([food, wood])
	// Identify a wildcard ingredient.
	const cut = h.subtract(both, food)
	const pattern = h.regex(/^minecraft:oak_/)
	const match = h.and([pattern, wood])
	// Pass the item and NBT.
	const plain = Item.of('minecraft:stick', { test: 1 })
	// Pass the item and NBT.
	const extra = Item.of('minecraft:stick', { test: 1, extra: 1 })
	// Pass the item and count or data.
	const parsed = Item.of('minecraft:stick', '{test:1}')
	// Pass the item and count or data.
	const expanded = Item.of('minecraft:stick', '{test:1,extra:2}')
	const partial = h.weakNBT(parsed)
	console.info(
		'CORE1201 types ' +
			[
				plain.nbt.getClass().getSimpleName(),
				plain.getShareTag().getClass().getSimpleName(),
				plain.nbt.copy().getClass().getSimpleName(),
				parsed.nbt.getClass().getSimpleName(),
				partial.test(parsed),
				partial.test(expanded)
			].join('/') +
			' END'
	)
	const strict = h.strongNBT(plain)
	const weak = h.weakNBT(plain)
	// Pass the item and NBT.
	const text = h.weakNBT(Item.of('minecraft:stick', { key: 'one' }))
	// Pass the item and NBT.
	const more = Item.of('minecraft:stick', { key: 'one', extra: 'two' })
	const custom = h[
		// Identify a wildcard ingredient.
		'custom(net.minecraft.world.item.crafting.Ingredient,java.util.function.Predicate)'
	](wood, s => s.id === 'minecraft:stick')
	console.info(
		'CORE1201 filters ' +
			[
				h.isWildcard(h.wildcard()),
				h.isWildcard(wood),
				wood.test(log),
				h.mod('minecraft').test(stick),
				// Identify a wildcard ingredient.
				h.stack(wood, 2).count
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 combine ' +
			[
				both.test(log),
				both.test(Item.of('minecraft:apple')),
				cut.test(log),
				cut.test(Item.of('minecraft:apple')),
				match.test(log),
				match.test(Item.of('minecraft:birch_log')),
				match.test(Item.of('minecraft:oak_planks'))
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 nbt ' +
			[
				strict.test(plain),
				strict.test(extra),
				weak.test(plain),
				weak.test(extra),
				weak.test(stick),
				text.test(more),
				String(plain.nbt),
				String(extra.nbt)
			].join('/') +
			' END'
	)
	console.info(
		'CORE1201 predicate ' + [custom.test(stick), custom.test(log)].join('/') + ' END'
	)
})
```

## What it does

`IngredientHelper.isWildcard()` returned true for the result of `IngredientHelper.wildcard()` and false for the logs tag. The wildcard accepted oak logs, birch logs and an iron ingot. The logs tag did not count as a wildcard. A stick ingredient returned itself from `asIngredient()`. It matched the stick item and rejected the apple. Only the all-items ingredient reported a wildcard. Forge already had the KubeJS wildcard, custom, custom predicate, mod, regex and creative tab serializers at server startup. They do not need to be registered again.
