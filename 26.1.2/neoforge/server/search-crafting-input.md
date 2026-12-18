---
title: Find items in a crafting input
topic_id: core.server.search-crafting-input
kind: guide
folders:
  - server_scripts
examples:
  - core.server.search-crafting-input.example
section: Server scripts
related:
  - core.server.recipe-summary
  - core.server.find-crafting-input-tag
  - core.server.recipe-primary
  - core.server.guide-matches-record
---

**Folder** [`kubejs/server_scripts/`](index.md)

Right-click cyan concrete with your main hand and read the server log. This example builds the diamond pickaxe pattern in memory without registering a recipe.

```javascript
// Inspect a diamond pickaxe pattern when a player uses cyan concrete.
BlockEvents.rightClicked('minecraft:cyan_concrete', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the vanilla crafting input class.
	const CraftingInput = Java.loadClass('net.minecraft.world.item.crafting.CraftingInput')
	// Use a separate stack for each ingredient.
	const diamond = () => Item.of('minecraft:diamond')
	// Leave unused slots empty.
	const empty = () => Item.empty
	// Build the vanilla pickaxe pattern in row order.
	const grid = CraftingInput.of(3, 3, [
		diamond(), diamond(), diamond(),
		empty(), Item.of('minecraft:stick'), empty(),
		empty(), Item.of('minecraft:stick'), empty()
	])
	console.info('RESULT gridsearch.all ' + grid.findAll().size())
	console.info('RESULT gridsearch.matches ' + [grid.findAll('minecraft:diamond').size(), grid.findAll('minecraft:stick').size()].join('/'))
	console.info('RESULT gridsearch.slot ' + [grid.find(4).id, grid.find(8).empty].join('/'))
	console.info('RESULT gridsearch.ordered ' + [grid.find('minecraft:stick', 1).id, grid.find('minecraft:stick', 2).empty].join('/'))
	console.info('RESULT gridsearch.both ' + [grid.findAll({ item: 'minecraft:stick', index: 4 }).size(), grid.findAll({ item: 'minecraft:stick', index: 0 }).size()].join('/'))
	// Change a returned copy and read the original slot again.
	const first = grid.find('minecraft:diamond')
	first.setCount(2)
	console.info('RESULT gridsearch.copy ' + [first.getCount(), grid.getItem(0).getCount()].join('/'))
})
```

## What it does

`findAll()` returns nine entries including the empty slots. Filtering finds three diamonds and two sticks. `find(4)` reads the center slot. With a stick filter, occurrence 1 finds the second stick and occurrence 2 returns an empty stack. An item and index filter must both match. Changing the returned diamond count leaves the original at one.
