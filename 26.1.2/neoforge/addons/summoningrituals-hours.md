---
title: Run a ritual at night
topic_id: addon.summoningrituals.summoningrituals-hours
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-hours.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Run a ritual at night.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.time('night'))
		.id('kubejs:ritual_hours')
})
```

## What it does

The night preset uses ticks 12000 through 24000 of the overworld clock. The check inspected the registered recipe. Use one flint and steel example at a time.
