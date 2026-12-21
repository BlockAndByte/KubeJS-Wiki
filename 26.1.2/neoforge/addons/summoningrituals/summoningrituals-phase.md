---
title: Require a full moon
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-phase
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-phase.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use only one flint and steel example at a time. Start the ritual with flint and use an iron ingot as the input.

## Syntax

`.conditions(callback)` passes a condition builder to the callback. Use `c.moonPhase(name)` on that builder. Select the phase by name. The full moon is phase zero. The check covers the registered condition.

## Example

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Require a full moon.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.moonPhase('full_moon'))
		.id('kubejs:ritual_phase')
})
```

## What it does

The moon phase check stores full moon as phase zero.
