---
title: Prepare an altar item output
topic_id: addon.summoningrituals.summoningrituals-output
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-output.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Create the diamond stack inside `ServerEvents.recipes`. On Minecraft 26.1.2, calling `SummoningItem.of` at the top of this file can fail with `Components not bound yet` before the recipe loads.

## Syntax

`ServerEvents.recipes(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `event => { … }` | Builds the output when the recipe event runs. |

`SummoningItem.of(item, count)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `'minecraft:diamond'` | Selects the output item. |
| `count` | `2` | Sets the number of diamonds in the stack. |

`diamonds.offset(offset)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `offset` | `[0, 2, 0]` | Moves the output two blocks up without moving it along X or Z. |

`event.recipes.summoningrituals.altar(catalyst)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `catalyst` | `'minecraft:flint'` | Selects the item used to start the ritual. |

`.input(ingredient)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `ingredient` | `'minecraft:iron_ingot'` | Requires an iron ingot on the altar. |

`.output(item)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `item` | `diamonds` | Uses the prepared stack with its position offset. |

`.id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `id` | `'kubejs:altar_diamonds'` | Identifies this recipe for replacement or removal. |

## Example

```javascript
// Wait until item components are available.
ServerEvents.recipes(event => {
	// Prepare a stack of two diamonds.
	const diamonds = SummoningItem.of('minecraft:diamond', 2)
	// Place the stack two blocks above the altar.
	diamonds.offset([0, 2, 0])
	// Use flint to start the ritual and an iron ingot as input.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(diamonds)
		.id('kubejs:altar_diamonds')
})
```

## What it does

The recipe uses flint to start a ritual with an iron ingot as input. It sets the output to two diamonds two blocks above the altar. The server registered one recipe with no failures using Summoning Rituals 3.15.1 and KubeJS 8.0.9.
