---
title: Limit an altar recipe to the Nether
topic_id: addon.summoningrituals.summoningrituals-dimension
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-dimension.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Limit an altar recipe to the Nether.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.dimension('minecraft:the_nether'))
		.id('kubejs:ritual_dimension')
})
```

## What it does

The location condition identifies the Nether. The check inspected the registered recipe. Use one flint and steel example at a time.
