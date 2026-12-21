---
title: Limit an altar recipe to the Nether
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-dimension
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-dimension.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use only one flint and steel example at a time. Start the ritual with flint and use an iron ingot as the input.

## Syntax

`.conditions(callback)` passes a condition builder to the callback. Use `c.dimension(id)` on that builder. Pass the dimension ID to require the Nether. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Limit an altar recipe to the Nether.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.dimension('minecraft:the_nether'))
		.id('kubejs:ritual_dimension')
})
```

## What it does

The location condition identifies the Nether.
