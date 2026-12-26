---
title: Craft flint and steel at an altar
topic_id: addon.summoningrituals.summoningrituals-flint-steel
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-flint-steel.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Insert one iron ingot into a Summoning Altar. Add flint last to start the ritual.

## Syntax

`event.recipes.summoningrituals.altar(activator).input(ingredient).output(result).time(ticks).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `activator` | `'minecraft:flint'` | Item used to activate the altar. |
| `ingredient` | `'minecraft:iron_ingot'` | Ingredient to match. |
| `result` | `SummoningItem.of('minecraft:flint_and_steel')` | Item or stack produced by the recipe. |
| `ticks` | `800` | Length of time in ticks. |
| `id` | `'kubejs:altar_flint_and_steel'` | Recipe ID used to look up or replace this recipe. |

`altar(activator)` selects flint to start the ritual. `.input(ingredient)` adds iron, `.output(result)` sets the product and `.time(ticks)` sets its duration.

## Example

```javascript
// Turn iron and flint into flint and steel at a summoning altar.
ServerEvents.recipes(event => {
	// Use flint to start the ritual after inserting the iron ingot.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.time(800)
		.id('kubejs:altar_flint_and_steel')
})
```

## What it does

The altar runs for 800 ticks, about 40 seconds at normal game speed. The completed ritual produces one flint and steel.
