---
title: "Keep empty columns in a pattern"
topic_id: core.recipes.no-shrink
kind: guide
folders:
  - server_scripts
examples:
  - core.recipes.no-shrink.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/no-shrink.js`

## Syntax

`recipe.noShrink()`

Keep the blank column in the iron hoe pattern. The diamond hoe uses `noMirror()` for comparison. The script checks each recipe by ID on a temporary three-by-three grid.

## Example

```javascript
// Keep empty columns in a pattern.
ServerEvents.recipes(event => {
	// Replace the diamond hoe recipe for comparison.
	event.remove({ id: 'minecraft:diamond_hoe' })
	event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:diamond_hoe', ['DD ', ' S ', ' S '], {
			D: 'minecraft:diamond',
			S: 'minecraft:stick'
		})
		.noMirror()
		.id('minecraft:diamond_hoe')
	event
		// Pass the result, pattern rows and ingredient key.
		.shaped('minecraft:iron_hoe', ['II ', ' S ', ' S '], {
			I: 'minecraft:iron_ingot',
			S: 'minecraft:stick'
		})
		.noShrink()
		.id('kubejs:iron_control')
})
// Compare the two patterns after recipe loading.
ServerEvents.loaded(event => {
	// Use the running server to look up recipes.
	const s = event.server
	// Create a temporary crafting context for the grid.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		s.overworld()
	)

	// Load the crafting container used to test each arrangement.
	const Grid = Java.loadClass('net.minecraft.world.inventory.TransientCraftingContainer')
	function check(id, material) {
		// Select the recipe by its exact ID.
		const recipe = s.recipeManager.byKey(Utils.id(id)).get()
		function matches(offset, shaft) {
			// Keep empty columns in a pattern.
			const g = new Grid(p.inventoryMenu, 3, 3)
			// Keep empty columns in a pattern.
			g.setItem(offset, Item.of(material))
			// Keep empty columns in a pattern.
			g.setItem(offset + 1, Item.of(material))
			// Keep empty columns in a pattern.
			g.setItem(shaft + 3, Item.of('minecraft:stick'))
			// Keep empty columns in a pattern.
			g.setItem(shaft + 6, Item.of('minecraft:stick'))
			// Keep empty columns in a pattern.
			return recipe.matches(g, s.overworld())
		}
		return [
			recipe.width,
			// Keep empty columns in a pattern.
			matches(0, 1),
			// Keep empty columns in a pattern.
			matches(1, 2),
			// Keep empty columns in a pattern.
			matches(1, 1),
			// Keep empty columns in a pattern.
			matches(0, 0)
		].join('/')
	}
	console.info(
		// Keep empty columns in a pattern.
		'fixed ' + check('minecraft:diamond_hoe', 'minecraft:diamond')
	)
	console.info(
		// Keep empty columns in a pattern.
		'padded ' + check('kubejs:iron_control', 'minecraft:iron_ingot')
	)
})
```

## What it does

Using `noShrink()` alone kept the padded iron hoe pattern three columns wide. Its mirrored arrangement matched with the blank column on the left and the handle still in the center. Shifting the handle to an outer column failed.
