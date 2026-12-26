---
title: Require a block beside an altar
topic_id: addon.summoningrituals.summoningrituals-pattern
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-pattern.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Require stone one block east of a north-facing altar. Use this flint and steel example on its own.

## Syntax

`event.recipes.summoningrituals.altar(activator).input(input).output(output).blockPattern(callback).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `activator` | `'minecraft:flint'` | Item used to activate the altar. |
| `input` | `'minecraft:iron_ingot'` | Ingredient to process. |
| `output` | `SummoningItem.of('minecraft:flint_and_steel')` | Item or stack produced by the recipe. |
| `callback` | `b => { … }` | Defines the arrangement of blocks around the altar. |
| `id` | `'kubejs:altar_pattern'` | Recipe ID used to look up or replace this recipe. |

`b.name(name).block(offset, id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `name` | `'Stone'` | Name used to identify the entry. |
| `offset` | `[1, 0, 0]` | Relative block position in the structure pattern. |
| `id` | `'minecraft:stone'` | Identifies the entry. |

`.blockPattern(callback)` supplies a pattern builder. Name the pattern and pass the relative coordinates and block ID to `.block(offset, id)`.

## Example

```javascript
// Require stone one block east of a north-facing altar.
ServerEvents.recipes(event => {
	// Use flint to start the ritual and an iron ingot as the input.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		// Offset, block.
		.blockPattern(b => b.name('Stone').block([1, 0, 0], 'minecraft:stone'))
		.id('kubejs:altar_pattern')
})
```

## What it does

The registered pattern records an offset of one along the X axis. Pattern offsets rotate with the altar.
