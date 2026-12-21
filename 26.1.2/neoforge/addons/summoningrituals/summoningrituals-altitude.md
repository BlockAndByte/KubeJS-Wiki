---
title: Limit altar elevation
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-altitude
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-altitude.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use only one flint and steel example at a time. Start the ritual with flint and use an iron ingot as the input.

## Syntax

`.conditions(callback)` passes a condition builder to the callback. Use `c.height(minY, maxY)` on that builder. Set the minimum and maximum altar heights. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Limit altar elevation.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		// Minimum, maximum.
		.conditions(c => c.height(64, 100))
		.id('kubejs:ritual_altitude')
})
```

## What it does

The location condition records a minimum Y of 64 and a maximum of 100.
