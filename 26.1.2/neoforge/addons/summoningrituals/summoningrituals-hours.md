---
title: Run a ritual at night
check_scope: Registered recipe only
topic_id: addon.summoningrituals.summoningrituals-hours
kind: guide
addon_id: summoningrituals
folders:
  - server_scripts
examples:
  - addon.summoningrituals.summoningrituals-hours.example
section: Addons
---

**Folder** [`kubejs/server_scripts/`](../../server/index.md)

Use only one flint and steel example at a time. Start the ritual with flint and use an iron ingot as the input.

## Syntax

`event.recipes.summoningrituals.altar(activator).input(input).output(output).conditions(callback).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `activator` | `'minecraft:flint'` | Item used to activate the altar. |
| `input` | `'minecraft:iron_ingot'` | Ingredient to process. |
| `output` | `SummoningItem.of('minecraft:flint_and_steel')` | Item or stack produced by the recipe. |
| `callback` | `c => { … }` | Configures the conditions the ritual must satisfy. |
| `id` | `'kubejs:ritual_hours'` | Recipe ID used to look up or replace this recipe. |

`c.time(preset)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `preset` | `'night'` | Time of day required by the ritual. |

`.conditions(callback)` passes a condition builder to the callback. Use `c.time(preset)` on that builder. Choose the night preset for the Overworld clock. The check covers the registered condition.

## Example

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

The night preset uses ticks 12000 through 24000 of the overworld clock.
