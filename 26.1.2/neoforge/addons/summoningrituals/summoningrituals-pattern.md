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
