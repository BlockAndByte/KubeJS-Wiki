---
title: Require open sky
topic_id: addon.summoningrituals.summoningrituals-sky
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-sky.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Require open sky.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.setOpenSky(true))
		.id('kubejs:ritual_sky')
})
```

## What it does

The stored location condition requires a view of the sky. The check inspected the registered recipe. Use one flint and steel example at a time.
