---
title: Require a full moon
topic_id: addon.summoningrituals.summoningrituals-phase
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-phase.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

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

The moon phase check stores full moon as phase zero. The check inspected the registered recipe. Use one flint and steel example at a time.
