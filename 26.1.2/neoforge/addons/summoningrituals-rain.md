---
title: Require rain without thunder
topic_id: addon.summoningrituals.summoningrituals-rain
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-rain.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Require rain without thunder.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.weather(w => w.setRaining(true).setThundering(false)))
		.id('kubejs:ritual_rain')
})
```

## What it does

The weather check requires rain and excludes thunder. The check inspected the registered recipe. Use one flint and steel example at a time.
