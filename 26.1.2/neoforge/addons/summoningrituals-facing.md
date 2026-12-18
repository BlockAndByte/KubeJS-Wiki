---
title: Require a north-facing altar
topic_id: addon.summoningrituals.summoningrituals-facing
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-facing.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../server/index.md)

Use this standalone altar example with flint as the initiator and an iron ingot as the input.

```javascript
// Adapt the flint and steel recipe for a summoning altar.
ServerEvents.recipes(event => {
	// Require a north-facing altar.
	event.recipes.summoningrituals.altar('minecraft:flint')
		.input('minecraft:iron_ingot')
		.output(SummoningItem.of('minecraft:flint_and_steel'))
		.conditions(c => c.facing('north'))
		.id('kubejs:ritual_facing')
})
```

## What it does

The block state condition requires north facing. The check inspected the registered recipe. Use one flint and steel example at a time.
