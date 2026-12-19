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

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/action-priority.js`

```javascript
// Choose which remainder rule runs.
ServerEvents.loaded(event => {
	const A = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.ingredientaction.IngredientAction'
	)
	const Grid = Java.loadClass('net.minecraft.world.inventory.TransientCraftingContainer')
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	// Choose which remainder rule runs.
	const g = new Grid(p.inventoryMenu, 3, 3)
	// Choose which remainder rule runs.
	g.setItem(0, Item.of('minecraft:milk_bucket'))
	// Choose which remainder rule runs.
	g.setItem(1, Item.of('minecraft:stick'))
	const a = A.parseList(
		JsonIO.parseRaw(
			'[{"type":"keep","filter_index":0},{"type":"consume","filter_index":0}]'
		)
	)
	const b = A.parseList(
		JsonIO.parseRaw(
			'[{"type":"consume","filter_index":0},{"type":"keep","filter_index":0}]'
		)
	)
	const none = A.parseList(JsonIO.parseRaw('[]'))
	console.info(
		'CORE1201 priority ' +
			// Choose which remainder rule runs.
			[A.getRemaining(g, 0, a).id, A.getRemaining(g, 0, b).id, g.getItem(0).id].join(
				'/'
			) +
			' END'
	)
	console.info(
		'CORE1201 default ' +
			[
				// Choose which remainder rule runs.
				A.getRemaining(g, 0, none).id,
				// Choose which remainder rule runs.
				A.getRemaining(g, 1, a).id,
				// Choose which remainder rule runs.
				A.getRemaining(g, 2, a).id
			].join('/') +
			' END'
	)
})
```

## What it does

When two ingredient actions matched the same milk bucket slot, only the first ran. Putting keep first returned the milk bucket. Putting consume first left nothing. With no action the slot returned an empty bucket.
