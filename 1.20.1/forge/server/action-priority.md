---
title: "Choose which remainder rule runs"
topic_id: core.server.action-priority
kind: guide
folders:
  - server_scripts
examples:
  - core.server.action-priority.example1
---

Load this server script before opening the test world.

`kubejs/server_scripts/action-priority.js`

## Syntax

`A.getRemaining(g, index, actions)`

Pass the grid, slot number and ordered list of rules. Both lists target slot zero.

## Example

```javascript
// Choose which remainder rule runs.
ServerEvents.loaded(event => {
	// Load the ingredient action helpers.
	const A = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.ingredientaction.IngredientAction'
	)
	// Use a temporary crafting grid.
	const Grid = Java.loadClass('net.minecraft.world.inventory.TransientCraftingContainer')
	// Use a Forge test player for the grid context.
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	// Choose which remainder rule runs.
	const g = new Grid(p.inventoryMenu, 3, 3)
	// Choose which remainder rule runs.
	g.setItem(0, Item.of('minecraft:milk_bucket'))
	// Choose which remainder rule runs.
	g.setItem(1, Item.of('minecraft:stick'))
	// Try keeping the milk bucket before consuming it.
	const a = A.parseList(
		JsonIO.parseRaw(
			'[{"type":"keep","filter_index":0},{"type":"consume","filter_index":0}]'
		)
	)
	// Reverse the order so consumption comes first.
	const b = A.parseList(
		JsonIO.parseRaw(
			'[{"type":"consume","filter_index":0},{"type":"keep","filter_index":0}]'
		)
	)
	// Use an empty list to check the default remainder.
	const none = A.parseList(JsonIO.parseRaw('[]'))
	console.info(
		'priority ' +
			// Choose which remainder rule runs.
			[A.getRemaining(g, 0, a).id, A.getRemaining(g, 0, b).id, g.getItem(0).id].join(
				'/'
			)
	)
	console.info(
		'default ' +
			[
				// Choose which remainder rule runs.
				A.getRemaining(g, 0, none).id,
				// Choose which remainder rule runs.
				A.getRemaining(g, 1, a).id,
				// Choose which remainder rule runs.
				A.getRemaining(g, 2, a).id
			].join('/')
	)
})
```

## What it does

When two ingredient actions matched the same milk bucket slot, only the first ran. Putting keep first returned the milk bucket. Putting consume first left nothing. With no action the slot returned an empty bucket.
