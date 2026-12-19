---
title: "Check how an action changes a remainder"
topic_id: core.server.action-transform
kind: guide
folders:
  - server_scripts
examples:
  - core.server.action-transform.example1
---

Load this server script before opening the test world.

Look for `CORE1201` in the log to find the values printed by the script.

`kubejs/server_scripts/action-transform.js`

```javascript
// Check how an action changes a remainder.
ServerEvents.loaded(event => {
	const A = Java.loadClass(
		'dev.latvian.mods.kubejs.recipe.ingredientaction.IngredientAction'
	)
	const Grid = Java.loadClass('net.minecraft.world.inventory.TransientCraftingContainer')
	const p = Java.loadClass('net.minecraftforge.common.util.FakePlayerFactory').getMinecraft(
		event.server.overworld()
	)

	// Check how an action changes a remainder.
	const grid = new Grid(p.inventoryMenu, 3, 3)
	const list = A.parseList(
		JsonIO.parseRaw(
			'[{"type":"keep"},{"type":"damage","damage":2},{"type":"replace","item":{"item":"minecraft:stick"}},{"type":"consume"},{"type":"custom","id":"unregistered"}]'
		)
	)
	// Check how an action changes a remainder.
	const run = (i, stack) => list.get(i).transform(stack, 0, grid)
	const hoe = Item.of('minecraft:diamond_hoe')
	hoe.damageValue = hoe.maxDamage - 3
	// Check how an action changes a remainder.
	const once = run(1, hoe)
	const near = once.maxDamage - once.damageValue
	// Check how an action changes a remainder.
	const broken = run(1, once).isEmpty()
	// Check how an action changes a remainder.
	const replacement = run(2, Item.of('minecraft:coal'))
	replacement.count = 7
	console.info(
		'CORE1201 transforms ' +
			[
				// Pass the item and count or data.
				run(0, Item.of('minecraft:apple', 3)).count,
				near,
				broken,
				// Check how an action changes a remainder.
				run(2, hoe).count,
				// Check how an action changes a remainder.
				run(3, hoe).isEmpty(),
				// Check how an action changes a remainder.
				run(4, hoe).isEmpty()
			].join('/') +
			' END'
	)
})
```

## What it does

The keep action returned one apple from a three-apple stack. Two points of damage left a hoe with one use, then the next hit broke it. A replacement returned a fresh copy each time. Consume and an unregistered custom action both returned empty stacks.
