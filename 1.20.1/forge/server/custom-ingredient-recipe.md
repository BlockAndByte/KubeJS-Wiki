---
title: "Check a custom ingredient after recipe loading"
topic_id: core.server.custom-ingredient-recipe
kind: guide
folders:
  - server_scripts
examples:
  - core.server.custom-ingredient-recipe.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/custom-ingredient-recipe.js`

```javascript
// Check a custom ingredient after recipe loading.
ServerEvents.recipes(event => {
	global.testHandle = null
	// Check a custom ingredient after recipe loading.
	const handle = Ingredient.custom('minecraft:stick', stack => stack.count > 1)
	global.testHandle = handle
	event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:diamond_hoe', ['DD', ' S', ' S'], {
			D: 'minecraft:diamond',
			S: handle
		})
		.id('kubejs:counted_hoe')
})
ServerEvents.loaded(event => {
	const s = event.server
	const vanilla = s.recipeManager.byKey(Utils.id('minecraft:diamond_hoe')).get()
	const r = s.recipeManager.byKey(Utils.id('kubejs:counted_hoe')).get()
	const Grid = Java.loadClass('net.minecraft.world.inventory.TransientCraftingContainer')
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		s.overworld()
	)

	// Check a custom ingredient after recipe loading.
	const grid = new Grid(p.inventoryMenu, 3, 3)
	// Check a custom ingredient after recipe loading.
	grid.setItem(0, Item.of('minecraft:diamond'))
	// Check a custom ingredient after recipe loading.
	grid.setItem(1, Item.of('minecraft:diamond'))
	// Choose a slot, then build its stack from the item ID and count.
	grid.setItem(4, Item.of('minecraft:stick', 2))
	function match(id, n) {
		// Choose a slot, then build its stack from the item ID and count.
		grid.setItem(7, Item.of(id, n))
		// Check a custom ingredient after recipe loading.
		return r.matches(grid, s.overworld())
	}
	console.info(
		'handle ' +
			[
				// Check a custom ingredient after recipe loading.
				match('minecraft:stick', 1),
				// Check a custom ingredient after recipe loading.
				match('minecraft:coal', 2),
				// Check a custom ingredient after recipe loading.
				match('minecraft:stick', 2)
			].join('/')
	)
	const stack = grid.getItem(7)
	console.info(
		'control ' +
			[
				// Check a custom ingredient after recipe loading.
				vanilla.matches(grid, s.overworld()),
				global.testHandle.test(stack),
				r.ingredients.get(5).test(stack),
				r.ingredients.get(5).toJson().has('uuid')
			].join('/')
	)
})
```

## What it does

A custom stick ingredient required a count above one. The original ingredient accepted a stack of two sticks, and the same grid matched the vanilla diamond hoe.

## Issues

The ingredient stored in the loaded shaped recipe rejected the two sticks even though its JSON retained a UUID. The recipe failed to match with one stick, two sticks or two coal in the lower handle slot. A standalone predicate test alone does not establish that the loaded recipe works.
