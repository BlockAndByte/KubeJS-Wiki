---
title: Limit altar light
topic_id: addon.summoningrituals.summoningrituals-light
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-light.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Limit altar light.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		// Minimum, maximum.
		.conditions(c => c.lightLevel(2, 6))
		.id('kubejs:ritual_light')
})
```

## What it does

The location condition stores a light range from 2 through 6. The check inspected the registered recipe. Use one flint and steel example at a time.
