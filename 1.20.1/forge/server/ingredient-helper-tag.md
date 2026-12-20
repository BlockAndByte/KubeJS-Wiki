---
title: "Create a tag ingredient by ID"
topic_id: core.server.ingredient-helper-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.ingredient-helper-tag.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/ingredient-helper-tag.js`

```javascript
// Create a tag ingredient by ID.
ServerEvents.loaded(event => {
	const h = IngredientHelper
	const log = Item.of('minecraft:oak_log')
	const stick = Item.of('minecraft:stick')
	const food = Ingredient.of('minecraft:apple')
	const wood = h.tag('minecraft:logs')
	const both = h.or([food, wood])
	// Create a tag ingredient by ID.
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
		// Create a tag ingredient by ID.
		'custom(net.minecraft.world.item.crafting.Ingredient,java.util.function.Predicate)'
	](wood, s => s.id === 'minecraft:stick')
	console.info(
		'CORE1201 filters ' +
			[
				h.isWildcard(h.wildcard()),
				h.isWildcard(wood),
				wood.test(log),
				h.mod('minecraft').test(stick),
				// Create a tag ingredient by ID.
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

Pass the ID without a hash to `IngredientHelper.tag('minecraft:logs')`. The resulting ingredient matched an oak log. Passing the ingredient and 2 to `IngredientHelper.stack()` produced a counted input. On Forge, the logs tag accepted oak and birch logs and rejected an iron ingot. A separate `minecraft` namespace check accepted all three. The global `IngredientHelper` was the same object returned by the platform lookup on Forge. A separately constructed Forge helper matched an apple and rejected a stick with an apple-only pattern.
