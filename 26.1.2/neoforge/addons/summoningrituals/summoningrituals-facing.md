---
title: Require a north-facing altar
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-facing
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-facing.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use only one flint and steel example at a time. Start the ritual with flint and use an iron ingot as the input.

## Syntax

`.conditions(callback)` passes a condition builder to the callback. Use `c.facing(direction)` on that builder. Supply the direction the altar must face. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Require a north-facing altar.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.facing('north'))
		.id('kubejs:ritual_facing')
})
```

## What it does

The block state condition requires north facing.
