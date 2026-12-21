---
title: Find crafting ingredients by tag
topic_id: core.server.find-crafting-input-tag
kind: guide
folders:
  - server_scripts
examples:
  - core.server.find-crafting-input-tag.example
section: Server scripts
related:
  - core.server.search-crafting-input
  - core.server.find-recipe-ids
  - core.server.find-recipes
  - core.server.count-recipes
---

**Folder** [`kubejs/server_scripts/`](../../index.md)

Right-click birch planks with your main hand. The script inspects a chest pattern in memory and logs the matches.

## Syntax

`grid.find(tag, occurrence)` counts matching slots from zero, skipping other slots.

`BlockEvents.rightClicked(target, callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `target` | `'minecraft:birch_planks'` | Limits the callback to this target. |
| `callback` | `event => { … }` | Handles a right-click on a block. |

`grid.findAll(tag)`

## Example

```javascript
// Run the check when a player uses birch planks.
// Match minecraft:birch_planks, then run the callback on right-click.
BlockEvents.rightClicked('minecraft:birch_planks', event => {
	if (event.hand.name() !== 'MAIN_HAND') return
	// Load the vanilla crafting input class.
	const CraftingInput = Java.loadClass('net.minecraft.world.item.crafting.CraftingInput')
	// Build a chest pattern from eight planks of two kinds.
	// Grid width, grid height, slots.
	const grid = CraftingInput.of(3, 3, [
		Item.of('minecraft:oak_planks'), Item.of('minecraft:birch_planks'), Item.of('minecraft:oak_planks'),
		Item.of('minecraft:birch_planks'), Item.empty, Item.of('minecraft:birch_planks'),
		Item.of('minecraft:oak_planks'), Item.of('minecraft:birch_planks'), Item.of('minecraft:oak_planks')
	])
	// Match any plank in the pattern.
	const tag = '#minecraft:planks'
	console.info('RESULT gridtags.count ' + grid.findAll(tag).size())
	// Ingredient, zero-based occurrence.
	console.info('RESULT gridtags.order ' + [grid.find(tag, 0).id, grid.find(tag, 1).id, grid.find(tag, 7).id].join('/'))
	// Ingredient, zero-based occurrence.
	console.info('RESULT gridtags.range ' + [grid.find(tag, -1).empty, grid.find(tag, 8).empty].join('/'))
	console.info('RESULT gridtags.center ' + grid.findAll({ item: tag, index: 4 }).size())
})
```

## What it does

The plank tag matches all eight oak and birch planks. Occurrences start at zero and follow the grid in row order. Occurrences 0, 1 and 7 return oak, birch and oak. Requesting occurrence -1 or 8 returns an empty stack. The empty center slot has no plank match.
