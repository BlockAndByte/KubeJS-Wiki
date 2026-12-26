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

`event.recipes.summoningrituals.altar(activator).input(input).output(output).conditions(callback).id(id)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `activator` | `'minecraft:flint'` | Item used to activate the altar. |
| `input` | `'minecraft:iron_ingot'` | Ingredient to process. |
| `output` | `SummoningItem.of('minecraft:flint_and_steel')` | Item or stack produced by the recipe. |
| `callback` | `c => { … }` | Configures the conditions the ritual must satisfy. |
| `id` | `'kubejs:ritual_rain'` | Recipe ID used to look up or replace this recipe. |

`c.weather(callback)`

| Argument | Value in this example | Purpose |
| --- | --- | --- |
| `callback` | `w => { … }` | Specifies the weather conditions required for the ritual. |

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
