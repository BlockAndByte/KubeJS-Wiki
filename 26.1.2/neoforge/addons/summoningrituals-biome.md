---
title: Restrict a ritual to a biome
topic_id: addon.summoningrituals.summoningrituals-biome
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-biome.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Restrict a ritual to a biome.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.biomes(['minecraft:desert']))
		.id('kubejs:ritual_biome')
})
```

## What it does

The location condition selects the desert biome. The check inspected the registered recipe. Use one flint and steel example at a time.
