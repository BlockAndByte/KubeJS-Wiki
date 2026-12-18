---
title: Limit altar elevation
topic_id: addon.summoningrituals.summoningrituals-altitude
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-altitude.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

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

The location condition records a minimum Y of 64 and a maximum of 100. The check inspected the registered recipe. Use one flint and steel example at a time.
