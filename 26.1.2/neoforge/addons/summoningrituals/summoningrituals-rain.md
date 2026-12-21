---
title: Require rain without thunder
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-rain
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-rain.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use only one flint and steel example at a time. Start the ritual with flint and use an iron ingot as the input.

## Syntax

`.conditions(callback)` passes a condition builder to the callback. Use `c.weather(callback)` on that builder. Set rain and thunder independently inside the weather callback. The check covers the registered condition.

## Example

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

The weather check requires rain and excludes thunder.
